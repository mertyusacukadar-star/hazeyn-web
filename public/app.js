(function () {
    const DEFAULT_DATA = {
        _meta: { updatedAt: 0 },
        settings: {
            brand: 'HÂZEYN Turizm Seyahat Acentası',
            phone: '0216 280 0 777',
            phone2: '0533 094 0683',
            whatsapp: '905330940683',
            email: 'info@hazeynturizm.com',
            website: 'https://www.hazeynturizm.com/tr/',
            instagram: 'hazeynturizm',
            address: 'Atatürk Mah. Gaffar Efendi Sk. Güder Han No:5, İç Kapı No:26, 34774 Ümraniye / İstanbul',
            heroTitle: 'Kutsal Yolculuğunuzda Güvenilir Rehberiniz',
            heroSubtitle: 'Hac, Umre ve yurt içi turlarında profesyonel organizasyon.',
            heroMode: 'slider',
            staffBannerKicker: 'HAZEYN TURİZM',
            staffBannerTitle: 'Deneyimli Kadro',
            staffBannerSubtitle: 'Hocalarımız, kafile sorumlularımız ve şirket çalışanlarımızı bu sayfadan tanıtabilirsiniz.',
            staffBannerImage: 'assets/hero.svg',
            blogBannerKicker: 'UMRE VE HAC REHBERİ',
            blogBannerTitle: 'Merak Edilenler',
            blogBannerSubtitle: 'İhram yasakları, vize işlemleri, hazırlık listesi ve yolculuk öncesi bilgilendirmeleri buradan yayınlayabilirsiniz.',
            blogBannerImage: 'assets/hero.svg',
            heroBanners: [
                { id: 'hb1', image: 'assets/gallery-medine.jpeg', title: 'Umre Pasaportla Değil, Niyetle Başlar', subtitle: 'Hazeyn Turizm ile manevi yolculuğunuzu güvenle planlayın.', textColor: '#ffffff', textPosition: 'left' },
                { id: 'hb2', image: 'assets/gallery-kuba.jpeg', title: 'Umre Yolculuğunuz Hazeyn ile Başlasın', subtitle: "Mekke ve Medine'de konforlu konaklama, rehberlik ve güvenli organizasyon.", textColor: '#ffffff', textPosition: 'left' }
            ],
            searchConsoleVerification: '',
            googleMapsEmbedUrl: 'https://www.google.com/maps?q=41.024651,29.09212&z=17&output=embed',
            officeImages: [],
            ga4MeasurementId: '',
            metaPixelId: '',
            googleAdsId: '',
            googleAdsWhatsappLabel: '',
            googleAdsPhoneLabel: '',
            googleAdsFormLabel: ''
        },
        tours: [
            { id: 't1', type: 'umre', title: 'Şevval Umresi', tag: 'Kesin Kalkışlı', departureDate: '2026-05-14', image: 'assets/hotel.svg', roomPrices: { '1': '1.650 USD', '2': '1.450 USD', '3': '1.350 USD', '4': '1.250 USD', '5+': '1.150 USD' }, nights: '11 Gece Mekke / 3 Gece Medine', hotels: 'Mekke: Voco Hotel\nMedine: Emaar Royal', airline: 'Türk Hava Yolları', price: '1.250 USD', program: '1. Gün: İstanbul çıkış ve Medineye varış.\n2-3. Gün: Medine ziyaretleri.\n4. Gün: Mekkeye geçiş ve umre ibadeti.\nSon Gün: Dönüş hazırlığı ve İstanbul uçuşu.' },
            { id: 't2', type: 'umre', title: 'Ramazan Umresi', tag: 'Yoğun Talep', departureDate: '2026-03-01', image: 'assets/hotel.svg', roomPrices: { '1': '2.050 USD', '2': '1.850 USD', '3': '1.750 USD', '4': '1.650 USD' }, nights: '14 Gece Mekke / 3 Gece Medine', hotels: 'Mekke: Swissotel Al Maqam\nMedine: Anwar Al Madinah', airline: 'Türk Hava Yolları', price: '1.650 USD', program: 'Ramazan ayına özel program. Sahur ve iftar düzeni, rehber eşliğinde ziyaretler ve grup takibi dahildir.' },
            { id: 't3', type: 'hac', title: '2026 Hac Programı', tag: 'Ön Kayıt', departureDate: '2026-05-25', image: 'assets/hero.svg', roomPrices: { '1': '9.950 USD', '2': '8.950 USD', '3': '8.650 USD', '4': '8.350 USD' }, nights: '40 Gün', hotels: 'Mekke: Swissotel Al Maqam\nMedine: Anwar Al Madinah', airline: 'Türk Hava Yolları', price: '8.950 USD', program: 'Hac ibadetleri, rehberlik, ulaşım, konaklama ve grup takibi program detaylarına göre planlanır.' },
            { id: 't4', type: 'yurtici', title: 'GAP Turu', tag: 'Kültür & Tarih', departureDate: '2026-06-08', image: 'assets/yurtici.svg', roomPrices: { '2': '15.000 TL', '3': '15.000 TL', '4': '15.000 TL' }, nights: '2 Gece 3 Gün', hotels: 'Şanlıurfa / Mardin otel konaklaması', airline: 'Otobüs veya uçaklı seçenek', price: '15.000 TL', program: 'Halfeti, Şanlıurfa, Mardin, Diyarbakır ve Gaziantep rotasına göre kültür turu programı.' },
            { id: 't5', type: 'yurtici', title: 'Karadeniz Turu', tag: 'Doğa', image: 'assets/yurtici.svg', nights: '5 Gece 6 Gün', hotels: 'Bölge otellerinde konaklama', airline: 'Otobüslü program', price: 'Fiyat Sorunuz', program: 'Yaylalar, doğa gezileri ve yöresel duraklardan oluşan örnek Karadeniz programı.' }
        ],
        reviews: [
            { id: 'r1', name: 'Ahmet Yılmaz', text: 'Harika bir umre deneyimi yaşadık. Her şey çok güzel organize edilmişti.', stars: 5 },
            { id: 'r2', name: 'Zeynep Kaya', text: 'Rehberimiz çok ilgiliydi. Otel ve ulaşım hizmetlerinden memnun kaldık.', stars: 5 },
            { id: 'r3', name: 'Mehmet Demir', text: 'Ailemle birlikte huzurlu ve güvenli bir yolculuk yaptık.', stars: 5 },
            { id: 'r4', name: 'Fatma Aydın', text: 'Her şey mükemmeldi. Tekrar tercih edeceğimiz bir acenta.', stars: 5 }
        ],
        gallery: [
            { id: 'g1', title: 'Medine Ziyareti', image: 'assets/gallery-medine.jpeg' },
            { id: 'g2', title: 'Kuba Mescidi', image: 'assets/gallery-kuba.jpeg' }
        ],
        staff: [
            { id: 's1', name: 'Emrullah Kesken', role: 'Umre Rehberi', image: 'assets/icon.png', bio: 'Hac ve umre organizasyonlarında misafirlere ibadet, ziyaret ve grup takibi konularında rehberlik eder.' },
            { id: 's2', name: 'Ahmet İkinci', role: 'Kafile Sorumlusu', image: 'assets/icon.png', bio: 'Program akışı, otel yerleşimi ve yolculuk sürecinde misafir memnuniyetine odaklanır.' },
            { id: 's3', name: 'Barış Ay', role: 'Şirket Yetkilisi', image: 'assets/icon.png', bio: 'Tur planlaması, operasyon ve iletişim süreçlerinde profesyonel destek sağlar.' }
        ],
        blogs: [
            { id: 'b1', category: 'Umre Rehberi', title: 'İhram Yasakları Nelerdir?', summary: 'Umreye gitmeden önce bilinmesi gereken temel ihram kuralları.', content: 'İhrama giren kişinin dikkat etmesi gereken bazı kurallar vardır. Koku sürmemek, saç ve tırnak kesmemek, avlanmamak, dikişli kıyafet giymemek gibi konular rehber eşliğinde detaylı anlatılır.' },
            { id: 'b2', category: 'Vize İşlemleri', title: 'Umre Vize İşlemleri Nasıl Yapılır?', summary: 'Pasaport, evrak ve vize süreci hakkında kısa bilgilendirme.', content: 'Umre vize işlemleri için pasaport bilgileri ve gerekli evraklar alınır. Başvuru süreci acenta tarafından takip edilir ve misafire gerekli bilgilendirme yapılır.' },
            { id: 'b3', category: 'Hazırlık', title: 'Umreye Giderken Neler Alınmalı?', summary: 'Yolculuk öncesi çanta hazırlığı ve gerekli eşyalar.', content: 'İhram, rahat terlik, kişisel ilaçlar, küçük çanta, şarj cihazı, pasaport ve gerekli evraklar yolculuk öncesinde hazır edilmelidir.' }
        ],
        passengerLists: [],
        tourCosts: {}
    };

    const SEO_DEFAULT_BLOGS = [
        { id: 'seo-evraklar', slug: 'umre-icin-gerekli-evraklar', category: 'Umre Rehberi', title: 'Umre için gerekli evraklar', summary: 'Pasaport, fotoğraf, kimlik ve başvuru sürecinde gereken temel belgeler.', content: 'Umre yolculuğu için geçerli pasaport, kimlik bilgileri, biyometrik fotoğraf ve güncel başvuru koşullarına göre istenen belgeler hazırlanmalıdır. Evrak listenizi program tarihinden önce acentamızla kontrol ederek eksikleri tamamlayabilirsiniz.' },
        { id: 'seo-2026-fiyatlari', slug: '2026-umre-fiyatlari', category: 'Umre Fiyatları', title: '2026 Umre fiyatları', summary: 'Oda tipi, tarih, uçuş ve otel seçiminin 2026 Umre fiyatlarına etkisi.', content: '2026 Umre fiyatları; program süresi, uçuş şehri, havayolu, Mekke ve Medine otelleri ile oda tipine göre değişir. Güncel ikili, üçlü ve dörtlü oda fiyatlarını aktif program sayfalarımızdan karşılaştırabilirsiniz.' },
        { id: 'seo-ilk-umre', slug: 'ilk-defa-umreye-gidecekler-icin-rehber', category: 'Umre Rehberi', title: 'İlk defa Umreye gidecekler için rehber', summary: 'İlk Umre yolculuğunuz öncesinde bilmeniz gereken temel adımlar.', content: 'İlk kez Umreye gidecek misafirlerimiz evrak, valiz, ihram, ibadet ve ziyaret hazırlıklarını yolculuktan önce planlamalıdır. Rehberlerimiz program boyunca havalimanından konaklamaya kadar kafileye eşlik eder.' },
        { id: 'seo-valiz', slug: 'umre-valizinde-neler-olmali', category: 'Hazırlık', title: 'Umre valizinde neler olmalı?', summary: 'Rahat ve düzenli bir yolculuk için pratik Umre valizi listesi.', content: 'Umre valizinde mevsime uygun rahat kıyafet, terlik, kişisel ilaçlar, küçük ibadet çantası, şarj cihazı ve gerekli evraklar bulunmalıdır. Sıvı ve bagaj kurallarını uçuş öncesinde kontrol etmeyi unutmayın.' },
        { id: 'seo-ihram', slug: 'ihrama-nasil-girilir', category: 'Umre Rehberi', title: 'İhrama nasıl girilir?', summary: 'Niyet, telbiye ve ihrama giriş sürecinin kısa anlatımı.', content: 'İhrama girmeden önce kişisel hazırlıklar tamamlanır, uygun kıyafet giyilir ve mikat sınırından önce niyet edilerek telbiye getirilir. Kafile rehberiniz zamanlama ve uygulama adımlarını yolculuk sırasında ayrıntılı olarak anlatır.' },
        { id: 'seo-ravza', slug: 'ravza-randevusu-nasil-alinir', category: 'Medine Rehberi', title: 'Ravza randevusu nasıl alınır?', summary: 'Ravza ziyareti için güncel randevu ve hazırlık adımları.', content: 'Ravza ziyareti için Suudi Arabistan tarafından kullanılan resmî uygulamadaki güncel randevu adımları takip edilir. Kurallar zaman içinde değişebildiği için hareket öncesinde kafile sorumlusunun bilgilendirmesini esas alın.' },
        { id: 'seo-sure', slug: 'umre-kac-gun-surer', category: 'Umre Rehberi', title: 'Umre kaç gün sürer?', summary: 'Farklı Umre program süreleri ve konaklama dağılımları.', content: 'Umre programları uçuş ve konaklama planına göre farklı gün ve gece seçenekleriyle hazırlanır. Mekke ve Medine konaklama dağılımını, ziyaret günlerini ve dönüş tarihini program detay sayfasında görebilirsiniz.' },
        { id: 'seo-otel', slug: 'mekke-ve-medinede-otel-secimi', category: 'Konaklama', title: 'Mekke ve Medine’de otel seçimi', summary: 'Harem mesafesi, servis ve oda özelliklerine göre otel seçimi.', content: 'Otel seçiminde Harem ve Mescid-i Nebevî mesafesi, servis imkânı, oda tipi ve program bütçesi birlikte değerlendirilmelidir. Her aktif programın otel adı ve mesafe bilgileri kendi detay sayfasında sunulur.' },
        { id: 'seo-yaslilar', slug: 'yaslilar-umreye-tek-basina-gidebilir-mi', category: 'Umre Rehberi', title: 'Yaşlılar Umreye tek başına gidebilir mi?', summary: 'İleri yaştaki misafirler için refakat, sağlık ve program seçimi önerileri.', content: 'İleri yaştaki misafirlerin sağlık durumu, hareket kabiliyeti ve ihtiyaç duyduğu destek program seçerken dikkate alınmalıdır. Uygun otel mesafesi ve kafile desteği için yolculuk öncesinde acentamızla görüşebilirsiniz.' }
    ];

    const page = document.body.dataset.page;
    const $ = (id) => document.getElementById(id);
    const appQuery = new URLSearchParams(location.search);
    const IS_MOBILE_APP = page === 'admin' && appQuery.get('mobile') === '1';
    const IS_APP_MODE = page === 'admin' && (appQuery.get('desktop') === '1' || IS_MOBILE_APP);
    const IS_SITE_ADMIN = page === 'admin' && !IS_APP_MODE;
    if (IS_APP_MODE) document.body.classList.add('desktop-app');
    if (IS_MOBILE_APP) document.body.classList.add('mobile-app');
    if (IS_SITE_ADMIN) document.body.classList.add('site-admin');
    const COMPANY_CONFIG = window.TurizmCompanies?.config || {
        hazeyn: {
            id: 'hazeyn', name: 'Hazeyn Turizm', shortName: 'Hazeyn', receiptPrefix: 'HZ',
            logo: 'assets/logo.png', loginLogo: 'assets/logo.png', receiptLogo: 'assets/hazeyn-logo-receipt.png', publicUrl: 'index.html', accent: '#c4912f'
        },
        hakikat: {
            id: 'hakikat', name: 'Hakikat Turizm', shortName: 'Hakikat', receiptPrefix: 'HK',
            logo: 'assets/hakikat-logo-white.png', loginLogo: 'assets/hakikat-logo.png', receiptLogo: 'assets/hakikat-logo.png', publicUrl: '', accent: '#628c2c'
        }
    };

    function normalizeCompanyId(value) {
        const id = String(value || '').trim().toLowerCase();
        return Object.hasOwn(COMPANY_CONFIG,id) ? id : 'hazeyn';
    }

    const requestedCompany = new URLSearchParams(location.search).get('company');
    let currentCompanyId = page === 'public' || IS_SITE_ADMIN
        ? 'hazeyn'
        : normalizeCompanyId(requestedCompany || localStorage.getItem('turizmLastCompany'));
    let state = null;
    let serverBase = null;
    async function rememberServerBase(data) { serverBase=clone(data); await idbSet(companyCacheKey()+':server-base',serverBase); }
    let adminLoggedIn = false;
    let workspaceUI = null;
    let busWorkspace = null;
    let sharedBusContext = null, busLoadSequence = 0;
    async function sharedBusRequest(company, tourId, body) {
        const response = await fetch('/api/bus-shared?company='+encodeURIComponent(company)+'&tourId='+encodeURIComponent(tourId), {
            method:body?'POST':'GET', headers:authorizedHeaders({'Content-Type':'application/json'}), cache:'no-store',
            ...(body?{body:JSON.stringify({...body,companySchema:2})}:{})
        });
        const data=await response.json();
        if(!response.ok || !data.ok)throw Error(data.error || 'Ortak otobüs bağlantısı kurulamadı.');
        return data;
    }
    async function renderBusWorkspace() {
        if (!IS_APP_MODE || !hasPermission('viewPassengers') || busWorkspace?.isDirty()) return;
        const tourId = selectedWorkspaceTourId, company=currentCompanyId, sequence=++busLoadSequence;
        if (!state.tours.some(t => String(t.id) === tourId)) return;
        busWorkspace?.reset();
        $('tab-buses').innerHTML='<p class="bus-empty">Otobüs planı yükleniyor…</p>';
        let context;
        try { context=await sharedBusRequest(company,tourId); }
        catch(error){
            if(sequence!==busLoadSequence||company!==currentCompanyId||tourId!==selectedWorkspaceTourId)return;
            $('tab-buses').innerHTML='<p class="bus-empty">'+escapeHtml(error.message)+'</p><button type="button" id="retryBusPlan">Tekrar dene</button>';
            $('retryBusPlan').onclick=renderBusWorkspace;return;
        }
        if(sequence!==busLoadSequence||company!==currentCompanyId||tourId!==selectedWorkspaceTourId||!adminLoggedIn)return;
        if(context.restricted){$('tab-buses').innerHTML='<p class="bus-empty">Bu program ortak otobüs planına bağlı. Görmek için plana dahil tüm firmalara erişim yetkisi gerekir.</p>';return;}
        sharedBusContext=context;
        if (!busWorkspace) busWorkspace = window.createBusWorkspace($('tab-buses'), {
            combine:async()=>{
                const sources=await window.chooseSharedBusSource({company:currentCompanyId,tourId:selectedWorkspaceTourId,catalog:sharedBusContext.catalog});
                if(!sources)return;
                await sharedBusRequest(currentCompanyId,selectedWorkspaceTourId,{action:'create',sources});
                busWorkspace.reset();await renderBusWorkspace();
            },
            extend:async()=>{
                const record=sharedBusContext.record;
                const sources=await window.chooseSharedBusSource({company:currentCompanyId,tourId:selectedWorkspaceTourId,catalog:sharedBusContext.catalog,existingSources:record.sources});
                if(!sources)return;
                await sharedBusRequest(currentCompanyId,selectedWorkspaceTourId,{action:'extend',id:record.id,revision:record.revision,sources});
                busWorkspace.reset();await renderBusWorkspace();
            },
            unlink:async()=>{
                const record=sharedBusContext.record;
                if(!record||!await window.askWorkspaceConfirmation('Ortak plan bağlantısı kaldırılsın mı? Ortak plan arşivde saklanır; programların birleştirme öncesi ayrı otobüs planları yeniden açılır. Yolcu ve ödeme kayıtları değişmez.'))return;
                await sharedBusRequest(currentCompanyId,selectedWorkspaceTourId,{action:'archive',id:record.id,revision:record.revision});
                busWorkspace.reset();await renderBusWorkspace();
            },
            refresh:async()=>{busWorkspace.reset();await renderBusWorkspace();},
            save: async (id, plan) => {
                if (!requirePermission('managePassengers')) return {ok:false};
                if(sharedBusContext?.record){
                    const record=sharedBusContext.record;
                    if(window.TurizmStateSync.equal(record.plan,plan)){const latest=await sharedBusRequest(currentCompanyId,id);if(latest.record?.id!==record.id)throw Error('Ortak plan bağlantısı değişti. Güncel planı açın.');sharedBusContext=latest;return {ok:true,plan:latest.record.plan,people:latest.people};}
                    sharedBusContext=await sharedBusRequest(currentCompanyId,id,{action:'save',id:record.id,revision:record.revision,plan});
                    return {ok:true,plan:sharedBusContext.record.plan,people:sharedBusContext.people};
                }
                const latestContext=await sharedBusRequest(currentCompanyId,id);
                if(latestContext.record||latestContext.restricted)throw Error('Bu program başka bir cihazdan ortak otobüse bağlandı. Düzeniniz korunuyor; sayfayı yenileyip ortak planı açın.');
                const previous = clone(state.tourBusPlans || {});
                const previousStamp = state._meta?.updatedAt;
                state.tourBusPlans = {...previous, [id]: plan};
                const ok = await saveData();
                const storedLocally = !ok && state._meta?.pendingSync === true && state._meta.updatedAt !== previousStamp;
                if (!ok && !storedLocally) state.tourBusPlans = previous;
                return {ok, storedLocally,plan:ok?state.tourBusPlans?.[id]:undefined,people:ok?window.TurizmBusPlan.roster(state.passengerLists,id):undefined};
            }
        });
        const record=context.record;
        busWorkspace.open({key:company+':'+tourId, tourId, company,
            logos:(record?record.sources.map(s=>s.company):[company]).map(id=>({name:COMPANY_CONFIG[id].name,url:new URL(COMPANY_CONFIG[id].receiptLogo||COMPANY_CONFIG[id].logo,location.href).href})),
            companyName:record?record.sources.map(s=>COMPANY_CONFIG[s.company].name).join(' + '):currentCompany().name,
            tourTitle:record?record.sources.map(s=>window.TurizmBusCompanies.names[s.company]+' / '+s.title+(s.date?' ('+s.date+')':'')).join(' + '):state.tours.find(t=>String(t.id)===tourId)?.title || '',
            // Çıktı başlığı kısa kalır: yalnız bu turun adı (ortak planda firma, şube ve tarih eklenmez).
            printTitle:state.tours.find(t=>String(t.id)===tourId)?.title || record?.sources?.[0]?.title || '',
            shared:record,canCombine:context.canCombine!==false,
            canExtend:record && Object.keys(context.catalog).some(c=>!record.sources.some(s=>s.company===c)),
            plan:record?.plan||state.tourBusPlans?.[tourId], people:record?context.people:window.TurizmBusPlan.roster(state.passengerLists,tourId),
            canEdit:hasPermission('managePassengers'),canPrint:hasPermission('exportPassengerLists')});
    }
    let selectedWorkspaceTourId = '';

    function workspaceTourId() { return workspaceUI?.isModern() ? selectedWorkspaceTourId : ''; }
    function workspacePassengerContexts() {
        const id = workspaceTourId();
        return allPassengerContexts().filter(context => !id || (id === '__unassigned__'
            ? !state.tours.some(tour => String(tour.id) === String(context.list.tourId))
            : String(context.list.tourId) === id));
    }

    function initWorkspaceUI() {
        if (!IS_APP_MODE || !window.TurizmWorkspaceUI) return;
        document.body.classList.add('workspace-modern');
        window.TurizmWorkspaceLogin?.install();
        workspaceUI = window.TurizmWorkspaceUI.create({
            snapshot: () => ({
                loggedIn: adminLoggedIn, companyId: currentCompanyId, companyName: currentCompany().name,
                cards: window.TurizmWorkspaceUI.buildTourCards(state?.tours || [], hasPermission('viewPassengers') ? state?.passengerLists || [] : []),
                permissions: Object.fromEntries(['manageTours', 'viewPassengers', 'viewAccounting', 'viewCosts'].map(key => [key, hasPermission(key)]))
            }),
            setTour: id => {
                selectedWorkspaceTourId = id;
                if ($('listTourSelect')) $('listTourSelect').disabled = Boolean(id && id !== '__unassigned__');
                if ($('costTourSelect')) $('costTourSelect').disabled = Boolean(id);
            },
            prepareTour: (id, tab) => {
                if (tab === 'passengers') {
                    if (id && id !== '__unassigned__' && $('listTourId').value !== id) {
                        renderPassengerTourSelect(id);
                        $('listTourSelect').value = id;
                        $('listTourSelect').dispatchEvent(new Event('change'));
                    } else if (id === '__unassigned__') clearPassengerForm();
                    renderPassengerAdmin();
                }
                if (tab === 'accounting') accountingSearchQuery = '';
                if (tab === 'costs') selectedCostTourId = id;
            },
            appearanceChanged: modern => {
                window.TurizmWorkspaceLists?.refresh();
                renderTourAdmin();
                const scoped = modern ? selectedWorkspaceTourId : '';
                $('listTourSelect').disabled = Boolean(scoped && scoped !== '__unassigned__');
                $('costTourSelect').disabled = Boolean(scoped);
                renderPassengerAdmin();
                if (!workspaceUI.hasChanges('tab-accounting')) renderAccounting(accountingSearchQuery);
            },
            discardPanel: tab => {
                if (tab === 'tab-costs') loadSelectedTourCosts();
                if (tab === 'tab-accounting') renderAccounting(accountingSearchQuery);
            },
            hasExtraChanges: panel => (!panel || panel === 'tab-buses') && Boolean(busWorkspace?.isDirty()),
            pendingWork: () => nusukPanel?.isDirty() ? { tab: 'nusuk', selector: '[data-nk-save]', message: 'Nusuk takibinde kaydedilmemiş değişiklik var. Değişiklikleri Kaydet veya Vazgeç düğmesini kullanın.' } : null,
            showPanel: switchTab, newTour: resetTourForm, editTour, deleteTour: deleteAccountingTour, toast
        });
    }
    let tempTourImage = '';
    let tempTourDetailBannerImage = '';
    let tempHotelMekkeImages = [];
    let tempHotelMedineImages = [];
    let tempTourGroupImages = [];
    let dragPassengerInfo = null;
    let dragHeroBannerInfo = null;
    let tempGalleryImage = '';
    let tempStaffImage = '';
    let tempBlogImage = '';
    let tempHeroBannerImage = '';
    let tempStaffBannerImage = '';
    let tempBlogBannerImage = '';
    let heroSlideIndex = 0;
    let heroTimer = null;
    let currentGalleryIndex = 0;
    let revealObserver = null;
    let publicRefreshInFlight = false;
    let accountingSearchQuery = '';
    let paymentStatusPanel = null;
    let currentAppUser = null;
    let desktopUsers = [];
    let selectedPassengerTourGroupId = '';
    let deferredMobileInstallPrompt = null;
    let selectedCostTourId = '';
    let whatsappIntegrationStatus = null;
    const surnameSortedLists = new Set();
    // Output preference only; never changes passenger records or company data.
    const roomingRelationshipLists = new Set();
    function roomingRelationshipKey(listId) {
        return JSON.stringify([currentCompanyId, listId]);
    }
    function includeRoomingRelationships(listId) {
        return roomingRelationshipLists.has(roomingRelationshipKey(listId));
    }
    const APP_PERMISSION_DEFINITIONS = [
        ['viewDashboard', 'Genel Bakış'], ['viewTours', 'Turları Gör'], ['manageTours', 'Tur Yönet'],
        ['viewPassengers', 'Yolcu Listelerini Gör'], ['managePassengers', 'Yolcu Yönet'], ['deletePassengerLists', 'Yolcu Listesi Sil'], ['exportPassengerLists', 'PDF / Excel'],
        ['viewAccounting', 'Muhasebeyi Gör'], ['managePrices', 'Fiyat Değiştir'], ['recordPayments', 'Ödeme Al'], ['voidPayments', 'Ödeme İptal'], ['printReceipts', 'Makbuz Yazdır'],
        ['sendWelcomeWhatsApp', 'WhatsApp Kayıt Mesajı'], ['sendReceiptWhatsApp', 'WhatsApp PDF Makbuz'], ['manageNusuk', 'Nusuk Bilgileri (şifre, vize)'],
        ['viewCosts', 'Maliyetleri Gör'], ['manageCosts', 'Maliyet Yönet'], ['manageRecovery', 'Tüm Firmalar: Yedek ve Kurtarma'], ['exportBackup', 'Yedek İndir']
    ];
    // Varsayılan olarak işaretlenmeyen hassas yetkiler.
    const OPT_IN_APP_PERMISSIONS = ['manageRecovery', 'manageNusuk'];
    const APP_TAB_PERMISSIONS = { dashboard: 'viewDashboard', tours: 'viewTours', passengers: 'viewPassengers', accounting: 'viewAccounting', costs: 'viewCosts', buses: 'viewPassengers', passports: 'viewPassengers', nusuk: 'viewPassengers' };
    const APP_ACTION_VIEW_PERMISSIONS = {
        manageTours: 'viewTours', managePassengers: 'viewPassengers', deletePassengerLists: 'viewPassengers', exportPassengerLists: 'viewPassengers',
        managePrices: 'viewAccounting', recordPayments: 'viewAccounting', voidPayments: 'viewAccounting', printReceipts: 'viewAccounting',
        sendWelcomeWhatsApp: 'viewPassengers', sendReceiptWhatsApp: 'viewAccounting', manageCosts: 'viewCosts', manageNusuk: 'viewPassengers'
    };

    function clone(obj) { return JSON.parse(JSON.stringify(obj)); }
    function uid(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

    function mobileAppIsInstalled() {
        return Boolean(window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true);
    }

    function updateMobileInstallBar() {
        const bar = $('mobileInstallBar');
        const text = $('mobileInstallText');
        const button = $('mobileInstallButton');
        if (!bar || !text || !button) return;
        const mobileBrowser = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (IS_MOBILE_APP && window.innerWidth <= 900);
        const dismissed = sessionStorage.getItem('turizmMobileInstallDismissed') === '1';
        if (!mobileBrowser || mobileAppIsInstalled() || dismissed) { bar.hidden = true; return; }
        const appleDevice = /iPhone|iPad|iPod/i.test(navigator.userAgent);
        bar.hidden = false;
        text.textContent = appleDevice
            ? 'iPhone: Safari’de Paylaş düğmesine basıp “Ana Ekrana Ekle”yi seç.'
            : deferredMobileInstallPrompt
                ? 'Turizm Muhasebe uygulamasını telefonuna yükle.'
                : 'Android: Tarayıcı menüsünden “Uygulamayı yükle”yi seç.';
        button.hidden = appleDevice || !deferredMobileInstallPrompt;
    }

    async function installMobileApp() {
        if (!deferredMobileInstallPrompt) return;
        await deferredMobileInstallPrompt.prompt();
        await deferredMobileInstallPrompt.userChoice;
        deferredMobileInstallPrompt = null;
        updateMobileInstallBar();
    }

    function setupMobileAppInstall() {
        updateMobileInstallBar();
        window.addEventListener('beforeinstallprompt', event => {
            event.preventDefault();
            deferredMobileInstallPrompt = event;
            updateMobileInstallBar();
        });
        window.addEventListener('appinstalled', () => {
            deferredMobileInstallPrompt = null;
            updateMobileInstallBar();
        });
        $('mobileInstallButton')?.addEventListener('click', installMobileApp);
        $('mobileInstallDismiss')?.addEventListener('click', () => {
            sessionStorage.setItem('turizmMobileInstallDismissed', '1');
            updateMobileInstallBar();
        });
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', () => navigator.serviceWorker.register('/service-worker.js').catch(error => console.warn('Mobil uygulama çevrimdışı desteği başlatılamadı.', error)), { once: true });
        }
    }

    function currentCompany() {
        return COMPANY_CONFIG[currentCompanyId] || COMPANY_CONFIG.hazeyn;
    }

    function desktopToken() {
        return IS_APP_MODE ? String(sessionStorage.getItem('turizmDesktopToken') || '') : '';
    }

    function isAppOwner() {
        return Boolean(IS_APP_MODE && currentAppUser && currentAppUser.role === 'owner');
    }

    function normalizeAppPermissions(source) {
        const explicit = source && typeof source === 'object' && !Array.isArray(source);
        return Object.fromEntries(APP_PERMISSION_DEFINITIONS.map(([key]) => [key, explicit ? source[key] === true : !OPT_IN_APP_PERMISSIONS.includes(key)]));
    }

    function hasPermission(permission) {
        if (!IS_APP_MODE || !permission || isAppOwner()) return true;
        return normalizeAppPermissions(currentAppUser?.permissions)[permission] === true;
    }

    function permissionLabel(permission) {
        return APP_PERMISSION_DEFINITIONS.find(([key]) => key === permission)?.[1] || 'Bu işlem';
    }

    function requirePermission(permission) {
        if (hasPermission(permission)) return true;
        toast(`${permissionLabel(permission)} yetkin yok.`);
        return false;
    }

    function allowedCompanyIds() {
        if (!IS_APP_MODE || isAppOwner()) return Object.keys(COMPANY_CONFIG);
        return Array.isArray(currentAppUser?.companies) ? currentAppUser.companies.filter(id => Object.hasOwn(COMPANY_CONFIG,id)) : [];
    }

    function canAccessCompany(companyId) {
        return allowedCompanyIds().includes(normalizeCompanyId(companyId));
    }

    function currentActor() {
        if (!IS_APP_MODE || !currentAppUser) return null;
        return { id: String(currentAppUser.id), username: String(currentAppUser.username), name: String(currentAppUser.displayName || currentAppUser.username) };
    }

    function actorName(value, fallback = '—') {
        if (!value) return fallback;
        if (typeof value === 'string') return value || fallback;
        return String(value.name || value.displayName || value.username || fallback);
    }

    function authorizedHeaders(extra = {}) {
        const headers = { ...extra, 'x-company-id': currentCompanyId };
        const token = desktopToken();
        if (IS_APP_MODE && token) {
            headers.Authorization = `Bearer ${token}`;
            headers['x-app-mode'] = 'desktop';
        } else {
            const password = getAdminPassword();
            if (password) headers['x-admin-password'] = password;
        }
        return headers;
    }

    function hasAdminCredential() {
        return Boolean(IS_APP_MODE ? desktopToken() : getAdminPassword());
    }

    function defaultDataForCompany() {
        const data = clone(DEFAULT_DATA);
        if (currentCompanyId === 'hazeyn') return data;
        data.settings = {
            ...data.settings,
            brand: currentCompany().name + ' Seyahat Acentası',
            phone: '', phone2: '', whatsapp: '', email: '', website: '', instagram: '', address: '',
            heroTitle: currentCompany().name, heroSubtitle: '', heroMode: 'single', heroBanners: [], officeImages: [],
            staffBannerKicker: currentCompany().name.toLocaleUpperCase('tr-TR'), staffBannerTitle: 'Deneyimli Kadro', staffBannerSubtitle: '', staffBannerImage: '',
            blogBannerKicker: currentCompany().name.toLocaleUpperCase('tr-TR'), blogBannerTitle: 'Merak Edilenler', blogBannerSubtitle: '', blogBannerImage: ''
        };
        data.tours = [];
        data.reviews = [];
        data.gallery = [];
        data.staff = [];
        data.blogs = [];
        data.passengerLists = [];
        return data;
    }

    function companyCacheKey() {
        return currentCompanyId === 'hazeyn' ? 'hazeynData' : `turizmData:${currentCompanyId}`;
    }

    function companyLogoUrl() {
        const company = currentCompany();
        return new URL(IS_APP_MODE ? (company.receiptLogo || company.logo) : company.logo, location.href).href;
    }

    function adminPasswordKey(companyId = currentCompanyId) {
        return `turizmAdminPassword:${normalizeCompanyId(companyId)}`;
    }

    function updateCompanyBranding() {
        if (page !== 'admin') return;
        const company = currentCompany();
        document.body.dataset.company = company.id;
        document.title = IS_APP_MODE ? `${company.name} • Turizm Muhasebe` : `${company.name} • Site Yönetimi`;
        document.querySelectorAll('[data-company-name]').forEach(el => { el.textContent = company.name; });
        document.querySelectorAll('[data-company-short-name]').forEach(el => { el.textContent = company.shortName; });
        // The browser tab icon follows the active company; the installed app keeps the shared icon.
        const tabIcon = document.querySelector('link[rel="icon"]');
        const nextIcon = company.appIcon || 'assets/mobile-app-icon-192.png?v=20261020-icons1';
        if (tabIcon && tabIcon.getAttribute('href') !== nextIcon) tabIcon.setAttribute('href', nextIcon);
        document.querySelectorAll('[data-company-logo]').forEach(el => {
            const context = el.dataset.companyLogo;
            el.src = context === 'login' ? company.loginLogo : company.logo;
            el.alt = company.name;
        });
        document.querySelectorAll('[data-company-choice]').forEach(button => {
            const selected = button.dataset.companyChoice === company.id;
            button.classList.toggle('active', selected);
            button.setAttribute('aria-pressed', String(selected));
        });
        if ($('companySwitcher') && $('companySwitcher').value !== company.id) $('companySwitcher').value = company.id;
        if ($('companySwitcher')) {
            Array.from($('companySwitcher').options).forEach(option => {
                const unavailable = IS_APP_MODE && adminLoggedIn && !canAccessCompany(option.value);
                option.hidden = unavailable;
                option.disabled = unavailable;
            });
        }
        if ($('companyAccountNote')) $('companyAccountNote').textContent = IS_APP_MODE
            ? 'Baş yönetici veya sana verilen çalışan hesabıyla giriş yap.'
            : `${company.name} kayıtları diğer firmadan tamamen ayrı tutulur.`;
        if (IS_APP_MODE && $('loginHeading')) $('loginHeading').textContent = `${company.name} Girişi`;
        if (IS_APP_MODE && $('loginKicker')) $('loginKicker').textContent = 'GİRİŞ YAPILACAK FİRMAYI SEÇ';
        if (IS_APP_MODE && $('signedUserName')) $('signedUserName').textContent = currentAppUser?.displayName || '—';
        if (IS_APP_MODE && $('dashboardGuideText')) $('dashboardGuideText').textContent = 'Turları, yolcu listelerini, ödemeleri ve makbuzları buradan yönetebilirsin. Muhasebe kayıtları site yönetiminden ayrı tutulur.';
        if (IS_APP_MODE && $('dashboardGuideDetail')) $('dashboardGuideDetail').textContent = 'Yolcu listeleri, oda planı, tahsilatlar, makbuzlar ve tur maliyetleri yalnızca Turizm Muhasebe uygulamasında görünür.';
        if (IS_APP_MODE) {
            ['reviews', 'gallery', 'staff', 'blog', 'settings'].forEach(tab => {
                document.querySelectorAll(`[data-tab="${tab}"], #tab-${tab}`).forEach(element => { element.hidden = true; element.style.display = 'none'; });
            });
            const toursTab = document.querySelector('[data-tab="tours"]');
            if (toursTab) toursTab.textContent = 'Muhasebe Turları';
        }
        if (IS_SITE_ADMIN) {
            if ($('loginKicker')) $('loginKicker').textContent = 'HAZEYN SİTE YÖNETİMİ';
            if ($('companyAccountNote')) $('companyAccountNote').textContent = 'Sitede yayınlanan tur ve içerikleri buradan yönetebilirsin.';
            document.querySelectorAll('.company-login-picker, .company-switcher, .global-passenger-search').forEach(element => { element.hidden = true; element.style.display = 'none'; });
            ['passengers', 'accounting', 'costs', 'users'].forEach(tab => {
                document.querySelectorAll(`[data-tab="${tab}"], #tab-${tab}`).forEach(element => { element.hidden = true; element.style.display = 'none'; });
            });
            // Pasaport bilgileri yalnız muhasebe uygulamasında görünür.
            document.querySelectorAll('[data-tab="passports"], #tab-passports').forEach(element => { element.hidden = true; element.style.display = 'none'; });
            const statLists = $('statLists');
            if (statLists?.closest('article')) statLists.closest('article').hidden = true;
            const topbarTitle = document.querySelector('.admin-topbar h1');
            if (topbarTitle) topbarTitle.textContent = 'Site Yönetimi';
            const loginTitle = document.querySelector('#loginScreen h1');
            if (loginTitle) loginTitle.textContent = 'Site Yönetimi';
        }
        document.querySelectorAll('.desktop-owner-only').forEach(element => { element.hidden = !isAppOwner(); element.style.display = isAppOwner() ? '' : 'none'; });
        document.querySelectorAll('[data-company-public-link]').forEach(publicLink => {
            publicLink.hidden = !company.publicUrl;
            publicLink.href = company.publicUrl || '#';
        });
        applyPermissionUI();
    }

    function applyPermissionUI() {
        if (!IS_APP_MODE || page !== 'admin') return;
        document.querySelectorAll('[data-permission]').forEach(element => {
            const allowed = element.id==='exportBtn'&&canManageRecovery() || hasPermission(element.dataset.permission);
            element.hidden = !allowed;
            element.style.display = allowed ? '' : 'none';
        });
        [['tourForm', 'manageTours'], ['passengerEditorCard', 'managePassengers']].forEach(([id, permission]) => {
            const element = $(id);
            if (!element) return;
            const allowed = hasPermission(permission);
            element.hidden = !allowed;
            element.style.display = allowed ? '' : 'none';
        });
        const canManageCosts = hasPermission('manageCosts');
        if ($('tourCostForm')) {
            $('tourCostForm').classList.toggle('permission-readonly', !canManageCosts);
            $('tourCostForm').querySelectorAll('[data-cost-field], [data-cost-paid-field], button[type="submit"]').forEach(control => { control.disabled = !canManageCosts; });
        }
        if ($('tab-users')) {
            $('tab-users').hidden = !isAppOwner();
            $('tab-users').style.display = isAppOwner() ? '' : 'none';
        }
        if (adminLoggedIn) {
            const active = document.querySelector('.admin-tab.active[data-tab]');
            const activePermission = active && APP_TAB_PERMISSIONS[active.dataset.tab];
            const activeDenied = active ? (active.dataset.tab === 'users' && !isAppOwner()) || (activePermission && !hasPermission(activePermission)) : !workspaceUI?.isModern();
            if (activeDenied) {
                const firstAllowed = ['dashboard', 'tours', 'passengers', 'accounting', 'costs'].find(tab => hasPermission(APP_TAB_PERMISSIONS[tab]));
                if (firstAllowed) switchTab(firstAllowed);
            }
        }
    }

    function slugifyTR(value) {
        const map = { 'ç': 'c', 'Ç': 'c', 'ğ': 'g', 'Ğ': 'g', 'ı': 'i', 'I': 'i', 'İ': 'i', 'ö': 'o', 'Ö': 'o', 'ş': 's', 'Ş': 's', 'ü': 'u', 'Ü': 'u' };
        return String(value || '').replace(/[çÇğĞıIİöÖşŞüÜ]/g, ch => map[ch] || ch).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 100);
    }

    function dateSlug(value) {
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value || ''));
        if (!match) return '';
        const months = ['ocak', 'subat', 'mart', 'nisan', 'mayis', 'haziran', 'temmuz', 'agustos', 'eylul', 'ekim', 'kasim', 'aralik'];
        const month = months[Number(match[2]) - 1];
        return month ? `${Number(match[3])}-${month}-${match[1]}` : '';
    }

    function defaultTourSlug(t) {
        const dated = dateSlug(t && t.departureDate);
        const type = String(t && t.type || 'umre');
        if (dated && type === 'umre') return `${dated}-umre-programi`;
        return slugifyTR([dated, t && t.title, type === 'umre' ? 'umre-programi' : ''].filter(Boolean).join('-')) || 'program';
    }

    function uniqueTourSlug(value, currentId) {
        const base = slugifyTR(value) || 'umre-programi';
        const used = new Set((state?.tours || []).filter(t => t.id !== currentId).map(t => slugifyTR(t.slug || defaultTourSlug(t))).filter(Boolean));
        if (!used.has(base)) return base;
        let suffix = 2;
        while (used.has(`${base}-${suffix}`)) suffix += 1;
        return `${base}-${suffix}`;
    }

    const TURKEY_PROVINCES = 'Adana|Adıyaman|Afyonkarahisar|Ağrı|Amasya|Ankara|Antalya|Artvin|Aydın|Balıkesir|Bilecik|Bingöl|Bitlis|Bolu|Burdur|Bursa|Çanakkale|Çankırı|Çorum|Denizli|Diyarbakır|Edirne|Elazığ|Erzincan|Erzurum|Eskişehir|Gaziantep|Giresun|Gümüşhane|Hakkâri|Hatay|Isparta|Mersin|İstanbul|İzmir|Kars|Kastamonu|Kayseri|Kırklareli|Kırşehir|Kocaeli|Konya|Kütahya|Malatya|Manisa|Kahramanmaraş|Mardin|Muğla|Muş|Nevşehir|Niğde|Ordu|Rize|Sakarya|Samsun|Siirt|Sinop|Sivas|Tekirdağ|Tokat|Trabzon|Tunceli|Şanlıurfa|Uşak|Van|Yozgat|Zonguldak|Aksaray|Bayburt|Karaman|Kırıkkale|Batman|Şırnak|Bartın|Ardahan|Iğdır|Yalova|Karabük|Kilis|Osmaniye|Düzce'.split('|');
    function normalizeDepartureCities(value) {
        const raw = Array.isArray(value) ? value : String(value || '').split(/[,/;+]/);
        const result = [],seen=new Set();
        raw.forEach(item => {
            const text=String(item || '').trim().slice(0,60),key=slugifyTR(text);
            const normalized=({ist:'istanbul',kny:'konya',afyon:'afyonkarahisar'})[key] || key;
            const city=TURKEY_PROVINCES.some(name=>slugifyTR(name)===normalized)?normalized:text;
            if(key&&!seen.has(normalized)){seen.add(normalized);result.push(city);}
        });
        return result.length ? result.slice(0,10) : ['istanbul'];
    }

    function departureCityName(city) {
        return TURKEY_PROVINCES.find(name=>slugifyTR(name)===city) || String(city);
    }
    function departureCityLabel(t) {
        const cities = normalizeDepartureCities(t && (t.departureCities || t.departureCity));
        const labels = cities.map(departureCityName);
        return `${labels.join(' / ')} çıkışlı`;
    }

    function normalizedTourStatus(t) {
        const raw = String(t && t.status || '').toLowerCase();
        if (raw === 'upcoming') return 'active';
        if (['active', 'completed', 'draft'].includes(raw)) return raw;
        const departure = parseLocalDate(t && t.departureDate);
        if (!departure) return 'active';
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return departure < today ? 'completed' : 'active';
    }

    function positiveInteger(value) {
        if (value === null || value === undefined || String(value).trim() === '') return '';
        const n = Number(value);
        return Number.isFinite(n) && n >= 0 ? Math.round(n) : '';
    }

    function durationLabel(t) {
        const days = positiveInteger(t && (t.durationDays ?? t.dayCount ?? t.days));
        const nights = positiveInteger(t && (t.durationNights ?? t.nightCount));
        if (days !== '') return nights !== '' ? `${days} Gün / ${nights} Gece` : `${days} Gün`;
        return String(t && t.nights || '').trim();
    }

    function legacyHotelName(text, city) {
        const line = String(text || '').split(/\n+/).find(item => slugifyTR(item).startsWith(slugifyTR(city)));
        return line ? line.replace(/^[^:]+:\s*/, '').trim() : '';
    }

    function textBlock(value) {
        if (Array.isArray(value)) return value.map(item => String(item || '').trim()).filter(Boolean).join('\n');
        return String(value || '').trim();
    }

    function normalizeTour(t, seenSlugs) {
        const source = t || {};
        let slug = slugifyTR(source.slug || defaultTourSlug(source));
        if (seenSlugs) {
            const base = slug || 'umre-programi';
            let suffix = 2;
            slug = base;
            while (seenSlugs.has(slug)) slug = `${base}-${suffix++}`;
            seenSlugs.add(slug);
        }
        return {
            ...source,
            slug,
            status: normalizedTourStatus(source),
            departureCities: normalizeDepartureCities(source.departureCities || source.departureCity),
            durationDays: positiveInteger(source.durationDays ?? source.dayCount ?? source.days),
            durationNights: positiveInteger(source.durationNights ?? source.nightCount),
            mekkeHotelName: String(source.mekkeHotelName || legacyHotelName(source.hotels, 'Mekke')).trim(),
            mekkeDistanceService: String(source.mekkeDistanceService || '').trim(),
            medineHotelName: String(source.medineHotelName || legacyHotelName(source.hotels, 'Medine')).trim(),
            medineDistanceService: String(source.medineDistanceService || '').trim(),
            flightDetails: String(source.flightDetails || '').trim(),
            includedServices: textBlock(source.includedServices),
            excludedServices: textBlock(source.excludedServices),
            visitProgram: textBlock(source.visitProgram),
            capacity: String(source.capacity || '').trim(),
            capacityStatus: ['available', 'limited', 'full', 'waitlist'].includes(source.capacityStatus) ? source.capacityStatus : 'available',
            groupImages: normalizeImageArray(source.groupImages),
            detailBannerImage: String(source.detailBannerImage || '').trim(),
            detailBannerKicker: String(source.detailBannerKicker || '').trim(),
            detailBannerTitle: String(source.detailBannerTitle || '').trim(),
            detailBannerSubtitle: String(source.detailBannerSubtitle || '').trim(),
            detailBannerPosition: ['center', 'left', 'right', 'top', 'bottom'].includes(source.detailBannerPosition) ? source.detailBannerPosition : 'center',
            seoTitle: String(source.seoTitle || '').trim(),
            seoDescription: String(source.seoDescription || '').trim()
        };
    }

    function normalizeTours(items) {
        const seen = new Set();
        return (Array.isArray(items) ? items : []).map(t => normalizeTour(t, seen));
    }

    function normalizeBlog(b) {
        const source = b || {};
        return { ...source, slug: slugifyTR(source.slug || source.title || source.id) };
    }

    function mergeSeoDefaultBlogs(items) {
        const list = (Array.isArray(items) ? items : []).map(normalizeBlog);
        const keys = new Set(list.flatMap(b => [slugifyTR(b.slug), slugifyTR(b.title)]).filter(Boolean));
        SEO_DEFAULT_BLOGS.forEach(item => {
            const normalized = normalizeBlog(item);
            if (keys.has(normalized.slug) || keys.has(slugifyTR(normalized.title))) return;
            list.push(normalized);
            keys.add(normalized.slug);
            keys.add(slugifyTR(normalized.title));
        });
        return list;
    }

    function syncTourSlugField(force) {
        const input = $('tourSlug');
        if (!input || (!force && input.dataset.manual === '1')) return;
        input.value = defaultTourSlug({ type: $('tourType')?.value, title: $('tourTitle')?.value, departureDate: $('tourDepartureDate')?.value });
    }

    function openHazeynDb() {
        return new Promise((resolve) => {
            if (!('indexedDB' in window)) return resolve(null);
            const req = indexedDB.open('hazeynTurizmDb', 1);
            req.onupgradeneeded = () => {
                const db = req.result;
                if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => resolve(null);
        });
    }

    async function idbGet(key) {
        const db = await openHazeynDb();
        if (!db) return null;
        return new Promise((resolve) => {
            const tx = db.transaction('kv', 'readonly');
            const req = tx.objectStore('kv').get(key);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => resolve(null);
            tx.oncomplete = () => db.close();
        });
    }

    async function idbSet(key, value) {
        const db = await openHazeynDb();
        if (!db) return false;
        return new Promise((resolve) => {
            const tx = db.transaction('kv', 'readwrite');
            tx.objectStore('kv').put(value, key);
            tx.oncomplete = () => { db.close(); resolve(true); };
            tx.onerror = () => { db.close(); resolve(false); };
        });
    }

    function escapeHtml(str) {
        return String(str ?? '').replace(/[&<>'"]/g, s => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[s]));
    }

    function stars(n) {
        return '★★★★★'.slice(0, Number(n) || 5);
    }

    function normalizePhone(phone) {
        return String(phone || '').replace(/[^0-9+]/g, '');
    }

    function airportCode(value) {
        return String(value || '').toLocaleUpperCase('tr-TR').replace(/[^A-Z]/g, '').slice(0, 3);
    }

    function firstLine(text) {
        return String(text || '').split('\n')[0];
    }

    function formatDateTR(value) {
        if (!value) return '';
        const d = new Date(String(value) + 'T12:00:00');
        if (Number.isNaN(d.getTime())) return String(value);
        return d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' });
    }

    function formatDateDMY(value) {
        const text = String(value || '').trim();
        if (!text) return '';
        const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
        return match ? `${match[3]}.${match[2]}.${match[1]}` : text;
    }

    function todayIso() {
        const now = new Date();
        const offset = now.getTimezoneOffset() * 60000;
        return new Date(now.getTime() - offset).toISOString().slice(0, 10);
    }

    function stableTextHash(value) {
        let hash = 2166136261;
        const text = String(value || '');
        for (let i = 0; i < text.length; i += 1) {
            hash ^= text.charCodeAt(i);
            hash = Math.imul(hash, 16777619);
        }
        return (hash >>> 0).toString(36);
    }

    function stablePassengerId(listId, passenger, index) {
        if (passenger && passenger.id) return String(passenger.id);
        const identity = [listId, passenger?.tc, passenger?.passportNo, passenger?.name, passenger?.birthDate, index].join('|');
        return `p_${stableTextHash(identity)}`;
    }

    function normalizePayment(payment) {
        const source = payment || {};
        const amount = Number(source.amount);
        return {
            ...source,
            id: String(source.id || uid('pay_')),
            receiptNo: String(source.receiptNo || createReceiptNumber()),
            amount: Number.isFinite(amount) && amount > 0 ? amount : 0,
            paidAt: String(source.paidAt || todayIso()),
            method: String(source.method || 'Nakit'),
            note: String(source.note || ''),
            voided: source.voided === true,
            createdAt: String(source.createdAt || new Date().toISOString())
        };
    }

    function normalizePassengerLists(items) {
        return (Array.isArray(items) ? items : []).map(list => {
            const source = list || {};
            const listId = String(source.id || uid('l'));
            const passengers = (Array.isArray(source.passengers) ? source.passengers : []).map((passenger, index) => {
                const accounting = passenger?.accounting || {};
                const agreedPrice = Number(accounting.agreedPrice);
                return {
                    ...(passenger || {}),
                    id: stablePassengerId(listId, passenger, index),
                    accounting: {
                        agreedPrice: Number.isFinite(agreedPrice) && agreedPrice >= 0 ? agreedPrice : '',
                        currency: ['USD', 'EUR', 'TRY'].includes(accounting.currency) ? accounting.currency : '',
                        priceSource: accounting.priceSource === 'custom' || (!accounting.priceSource && accounting.agreedPrice !== '' && accounting.agreedPrice !== undefined) ? 'custom' : 'room',
                        payments: (Array.isArray(accounting.payments) ? accounting.payments : []).map(normalizePayment)
                    }
                };
            });
            return { ...source, id: listId, passengers };
        });
    }

    const TOUR_COST_FIELDS = ['mekkeHotelFood', 'medineHotelFood', 'devrekamil', 'flight', 'visa', 'bag', 'office', 'extra'];

    function normalizeTourCosts(source) {
        const normalized = {};
        if (!source || typeof source !== 'object' || Array.isArray(source)) return normalized;
        Object.entries(source).forEach(([tourId, record]) => {
            if (!tourId || !record || typeof record !== 'object') return;
            const costs = {};
            TOUR_COST_FIELDS.forEach(field => {
                const amount = Number(record[field]);
                costs[field] = Number.isFinite(amount) && amount >= 0 ? amount : 0;
                const paidAmount = Number(record[`${field}Paid`]);
                costs[`${field}Paid`] = Number.isFinite(paidAmount) && paidAmount >= 0 ? paidAmount : 0;
            });
            normalized[String(tourId)] = {
                ...record,
                ...costs,
                currency: ['USD', 'EUR', 'TRY'].includes(record.currency) ? record.currency : 'USD'
            };
        });
        return normalized;
    }

    /* PASAPORT KONTROLÜ: uçuş tarihinde en az 6 ay geçerlilik */
    function parseLocalDate(value) {
        if (!value) return null;
        const d = new Date(String(value) + 'T12:00:00');
        return Number.isNaN(d.getTime()) ? null : d;
    }

    function addCalendarMonths(date, months) {
        const d = new Date(date.getTime());
        const originalDay = d.getDate();
        d.setDate(1);
        d.setMonth(d.getMonth() + months);
        const lastDay = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
        d.setDate(Math.min(originalDay, lastDay));
        return d;
    }

    function isPassportExpiring(endDate, flightDate) {
        const end = parseLocalDate(endDate);
        const flight = parseLocalDate(flightDate);
        if (!end || !flight) return false;
        return end < addCalendarMonths(flight, 6);
    }

    function passengerFlightAgeGroup(birthDate, flightDate) {
        const birth = parseLocalDate(birthDate);
        const flight = parseLocalDate(flightDate);
        if (!birth || !flight || birth > flight) return 'adult';
        const secondBirthday = new Date(birth.getTime());
        secondBirthday.setFullYear(secondBirthday.getFullYear() + 2);
        if (flight < secondBirthday) return 'infant';
        const eleventhBirthday = new Date(birth.getTime());
        eleventhBirthday.setFullYear(eleventhBirthday.getFullYear() + 11);
        return flight < eleventhBirthday ? 'child' : 'adult';
    }

    function isPassengerInfant(birthDate, flightDate) {
        return passengerFlightAgeGroup(birthDate, flightDate) === 'infant';
    }

    function isPassengerChild(birthDate, flightDate) {
        return passengerFlightAgeGroup(birthDate, flightDate) === 'child';
    }

    function getListFlightDate(list) {
        const tour = state && state.tours ? state.tours.find(t => t.id === list.tourId) : null;
        return (tour && tour.departureDate) || list.date || '';
    }

    function passportStatus(passenger, flightDate) {
        if (!passenger.passportEnd) return { level: 'missing', label: 'Bitiş tarihi eksik' };
        if (!flightDate) return { level: 'missing', label: 'Uçuş tarihi eksik' };
        if (isPassportExpiring(passenger.passportEnd, flightDate)) return { level: 'danger', label: '6 ay kuralını karşılamıyor' };
        return { level: 'ok', label: 'Uygun' };
    }

    /* ODA RENGİ KONTROLÜ */
    function getRoomColorClass(roomTitle) {
        if (!roomTitle) return '';
        if (roomTitle.includes('2 Kişilik')) return 'room-color-2';
        if (roomTitle.includes('3 Kişilik')) return 'room-color-3';
        if (roomTitle.includes('4 Kişilik')) return 'room-color-4';
        return '';
    }

    function getRoomPrices(t) {
        const rp = (t && t.roomPrices) || {};
        return {
            '1': rp['1'] || rp.one || '',
            '2': rp['2'] || rp.two || '',
            '3': rp['3'] || rp.three || '',
            '4': rp['4'] || rp.four || '',
            '5+': rp['5+'] || rp.fivePlus || rp.five || ''
        };
    }

    function cleanRoomPrices(prices) {
        const p = prices || {};
        const result = {};
        ['1', '2', '3', '4', '5+'].forEach(k => {
            const value = String(p[k] || '').trim();
            if (value) result[k] = value;
        });
        return result;
    }

    function roomPriceEntries(t) {
        const prices = getRoomPrices(t);
        return ['1', '2', '3', '4', '5+'].map(k => ({ key: k, label: k + ' Kişilik Oda', value: String(prices[k] || '').trim() })).filter(x => x.value);
    }

    function formatPerPersonPrice(value) {
        const clean = String(value || '').trim();
        if (!clean) return 'Fiyat Sorunuz';
        if (/fiyat\s*sorunuz/i.test(clean)) return 'Fiyat Sorunuz';
        return /^kişi\s*başı/i.test(clean) ? clean : 'Kişi Başı ' + clean;
    }

    function previewRoomEntry(t) {
        const entries = roomPriceEntries(t);
        return entries.find(e => e.key === '2') || entries.find(e => e.key === '3') || entries[0] || null;
    }

    function pricePreview(t) {
        const preferred = previewRoomEntry(t);
        if (preferred) return formatPerPersonPrice(preferred.value);
        return formatPerPersonPrice(t.price || '');
    }

    function startingPriceValue(t) {
        const priced = roomPriceEntries(t).map(entry => ({ ...entry, amount: Number(String(entry.value).replace(/[^0-9]/g, '')) })).filter(entry => Number.isFinite(entry.amount) && entry.amount > 0).sort((a, b) => a.amount - b.amount);
        return priced[0]?.value || String(t && t.price || '').trim() || 'Fiyat Sorunuz';
    }

    function seoTextsForTour(source) {
        const t = normalizeTour(source || {});
        const date = formatDateTR(t.departureDate);
        const days = t.durationDays ? `${t.durationDays} Günlük` : '';
        const titleBase = [date, days, t.type === 'umre' ? 'Umre Programı' : t.title].filter(Boolean).join(' ');
        const cities = departureCityLabel(t).replace(/ çıkışlı$/i, '');
        const hotels = [t.mekkeHotelName, t.medineHotelName].filter(Boolean).join(' ve ');
        return {
            title: `${titleBase || t.title} | ${currentCompany().name}`.slice(0, 70),
            description: `${date ? `${date} tarihli ` : ''}${t.durationDays ? `${t.durationDays} günlük ` : ''}${cities ? `${cities} çıkışlı ` : ''}Umre programı${hotels ? `; ${hotels} konaklamaları` : ''}, uçuş, oda fiyatları ve ziyaret ayrıntıları.`.replace(/\s+/g, ' ').slice(0, 180)
        };
    }

    function fillTourSeo(force = true) {
        const draft = normalizeTour({
            type: $('tourType').value,
            title: $('tourTitle').value.trim(),
            departureDate: $('tourDepartureDate').value,
            departureCities: normalizeDepartureCities($('tourDepartureCities').value),
            durationDays: positiveInteger($('tourDurationDays').value),
            mekkeHotelName: $('tourMekkeHotelName').value.trim(),
            medineHotelName: $('tourMedineHotelName').value.trim()
        });
        const seo = seoTextsForTour(draft);
        if (force || !$('tourSeoTitle').value.trim()) $('tourSeoTitle').value = seo.title;
        if (force || !$('tourSeoDescription').value.trim()) $('tourSeoDescription').value = seo.description;
    }

    function capacityLabel(t) {
        const labels = { available: 'Müsait', limited: 'Sınırlı Kontenjan', full: 'Kontenjan Dolu', waitlist: 'Yedek Liste' };
        return String(t && t.capacity || '').trim() || labels[t && t.capacityStatus] || '';
    }

    function priceTableHtml(t) {
        const entries = roomPriceEntries(t);
        if (entries.length) {
            return `<div class="price-list"><h3>Oda Tipine Göre Kişi Başı Fiyatlar</h3>${entries.map(e => `<div><span>${escapeHtml(e.label)}</span><b>${escapeHtml(formatPerPersonPrice(e.value))}</b></div>`).join('')}</div>`;
        }
        return `<p><b>Fiyat:</b> ${escapeHtml(formatPerPersonPrice(t.price || ''))}</p>`;
    }

    function tourWhatsappMessage(t) {
        const date = formatDateTR(t.departureDate);
        const parts = [t.title];
        if (date) parts.push(date + ' kalkışlı');
        parts.push('program için bilgi almak istiyorum.');
        return 'Merhaba, ' + parts.filter(Boolean).join(' ');
    }

    function tourWhatsappHref(t) {
        return 'https://wa.me/' + normalizePhone(state.settings.whatsapp) + '?text=' + encodeURIComponent(tourWhatsappMessage(t));
    }

    function askAppConfirmation(message) { return IS_APP_MODE && window.askWorkspaceConfirmation ? window.askWorkspaceConfirmation(message) : Promise.resolve(window.confirm(message)); }

    function showAppError(message) {
        if (!adminLoggedIn && window.TurizmWorkspaceLogin?.showError(message)) return;
        let notice = document.getElementById('appErrorNotice');
        if (!notice) { notice = document.createElement('div'); notice.id='appErrorNotice'; notice.className='app-error-notice'; notice.setAttribute('role','alert'); document.body.append(notice); }
        notice.replaceChildren(); const text=document.createElement('span'); text.textContent=message; const close=document.createElement('button'); close.type='button'; close.textContent='Kapat'; close.onclick=()=>notice.remove(); notice.append(text,close);
    }

    function toast(msg, target) {
        const el = $('toast');
        if (!el) { showAppError(msg); return; }
        const actionable=window.TurizmGuidance?.show(el,msg,target);
        if(!window.TurizmGuidance)el.textContent=msg;
        el.classList.add('show');
        clearTimeout(el._t);
        el._t = setTimeout(() => el.classList.remove('show'), actionable?15000:6500);
    }

    function getAdminPassword() {
        return sessionStorage.getItem(adminPasswordKey()) || sessionStorage.getItem('turizmAdminPassword') || sessionStorage.getItem('hazeynAdminPassword') || '';
    }

    async function validateAdminPassword(password) {
        if (location.protocol !== 'file:') {
            try {
                const res = await fetch('/api/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', 'x-company-id': currentCompanyId },
                    body: JSON.stringify({ password, company: currentCompanyId })
                });
                if (res.ok) {
                    sessionStorage.setItem(adminPasswordKey(), password);
                    sessionStorage.setItem('turizmAdminPassword', password);
                    return true;
                }
                if (res.status !== 404 && res.status !== 405) return false;
            } catch (e) {
                console.warn('Sunucu şifre kontrolü yapılamadı, yerel kontrol deneniyor.', e);
            }
        }
        // Yonetici sifresi yalnizca sunucudaki ortam degiskeni / sunucu dogrulamasi
        // ile kontrol edilir; site verisi veya istemci paketi icinde tutulmaz.
        return false;
    }

    function storeDesktopSession(result) {
        currentAppUser = result && result.user ? result.user : null;
        if (result && result.token) sessionStorage.setItem('turizmDesktopToken', result.token);
        if (currentAppUser) sessionStorage.setItem('turizmDesktopUser', JSON.stringify(currentAppUser));
    }

    function clearDesktopSession() {
        currentAppUser = null;
        desktopUsers = [];
        sessionStorage.removeItem('turizmDesktopToken');
        sessionStorage.removeItem('turizmDesktopUser');
    }

    async function validateDesktopLogin(username, password) {
        try {
            const res = await fetch('/api/app-auth?action=login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: String(username || 'admin').trim() || 'admin', password })
            });
            const result = await res.json().catch(() => ({}));
            if (!res.ok || !result.token || !result.user) return { ok: false, error: result.error || 'Kullanıcı adı veya şifre hatalı.' };
            storeDesktopSession(result);
            const allowed = allowedCompanyIds();
            if (!allowed.includes(currentCompanyId)) {
                clearDesktopSession();
                return { ok: false, error: `Bu kullanıcı ${currentCompany().name} hesabına yetkili değil. Giriş ekranından yetkili olduğu firmayı seçsin.` };
            }
            localStorage.setItem('turizmLastCompany', currentCompanyId);
            return { ok: true };
        } catch (error) {
            return { ok: false, error: 'Giriş sistemiyle bağlantı kurulamadı.' };
        }
    }

    async function restoreDesktopSession() {
        if (!IS_APP_MODE || !desktopToken()) return false;
        try {
            const res = await fetch('/api/app-auth?action=me', { cache: 'no-store', headers: authorizedHeaders() });
            const result = await res.json().catch(() => ({}));
            if (!res.ok || !result.user) throw new Error(result.error || 'Oturum geçersiz.');
            currentAppUser = result.user;
            sessionStorage.setItem('turizmDesktopUser', JSON.stringify(currentAppUser));
            const allowed = allowedCompanyIds();
            if (!allowed.includes(currentCompanyId)) currentCompanyId = allowed[0] || 'hazeyn';
            return true;
        } catch (error) {
            clearDesktopSession();
            return false;
        }
    }

    async function desktopApi(action, options = {}) {
        const method = options.method || 'GET';
        const request = {
            method,
            cache: 'no-store',
            headers: authorizedHeaders(method === 'POST' ? { 'Content-Type': 'application/json' } : {})
        };
        if (method === 'POST') request.body = JSON.stringify(options.body || {});
        const res = await fetch(`/api/app-auth?action=${encodeURIComponent(action)}`, request);
        const result = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(result.error || 'İşlem tamamlanamadı.');
        return result;
    }

    function renderWhatsAppIntegrationStatus() {
        const target = $('whatsappIntegrationStatus');
        if (!target || !IS_APP_MODE) return;
        const number = $('whatsappSenderNumber');
        if (number) number.textContent = whatsappIntegrationStatus?.senderNumber || (!['hazeyn','hakikat'].includes(currentCompanyId) ? currentCompany().name+' WhatsApp' : '+90 332 351 43 51');
        target.className = 'whatsapp-status';
        if (!whatsappIntegrationStatus) {
            target.classList.add('checking');
            target.textContent = 'Bağlantı kontrol ediliyor…';
            return;
        }
        if (whatsappIntegrationStatus.connected) {
            target.classList.add('ready');
            target.textContent = 'Meta bağlantısı hazır • otomatik gönderim açık';
            return;
        }
        if (whatsappIntegrationStatus.error) {
            target.classList.add('error');
            target.textContent = whatsappIntegrationStatus.error;
            return;
        }
        target.classList.add('waiting');
        target.textContent = 'Meta bağlantısı bekliyor • erişim anahtarı ve telefon kimliği gerekli';
    }

    async function whatsappApi(action, body, context) {
        const method = body ? 'POST' : 'GET';
        const response = await fetch(`/api/whatsapp?action=${encodeURIComponent(action)}&company=${encodeURIComponent(context?.company || currentCompanyId)}`, {
            method,
            cache: 'no-store',
            headers: context ? { ...context.headers, ...(body ? { 'Content-Type': 'application/json' } : {}) } : authorizedHeaders(body ? { 'Content-Type': 'application/json' } : {}),
            ...(body ? { body: JSON.stringify(body) } : {})
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok) {
            const error = new Error(result.error || 'WhatsApp işlemi tamamlanamadı.');
            error.configured = result.configured;
            throw error;
        }
        return result;
    }

    async function loadWhatsAppIntegrationStatus(force = false) {
        if (!IS_APP_MODE || !adminLoggedIn) return null;
        if (whatsappIntegrationStatus && !force) return whatsappIntegrationStatus;
        whatsappIntegrationStatus = null;
        renderWhatsAppIntegrationStatus();
        try {
            whatsappIntegrationStatus = await whatsappApi('status');
        } catch (error) {
            whatsappIntegrationStatus = { connected: false, error: error.message || 'WhatsApp bağlantısı kontrol edilemedi.' };
        }
        renderWhatsAppIntegrationStatus();
        return whatsappIntegrationStatus;
    }

    async function sendWhatsAppWelcome(listId, passengerId, { silent = false } = {}) {
        if (!requirePermission('sendWelcomeWhatsApp')) return false;
        try {
            const status = await loadWhatsAppIntegrationStatus();
            if (!status?.connected) throw new Error('Kurumsal WhatsApp bağlantısı henüz tamamlanmadı.');
            await whatsappApi('welcome', { listId, passengerId });
            if (!silent) toast('“Hayırlı olsun, kaydınız oluşturulmuştur” mesajı WhatsApp’tan gönderildi.');
            return true;
        } catch (error) {
            if (!silent) toast(`WhatsApp kayıt mesajı gönderilemedi: ${error.message}`);
            return false;
        }
    }

    async function sendNewPassengerWelcomeMessages(list, previousList) {
        if (!IS_APP_MODE || !hasPermission('sendWelcomeWhatsApp')) return;
        const previousIds = new Set((previousList?.passengers || []).map(passenger => String(passenger.id)));
        const recipients = (list.passengers || []).filter(passenger => passenger.phone && !previousIds.has(String(passenger.id)));
        if (!recipients.length) return;
        // Sending after the confirmed save must not lock the passenger editor.
        // Capture the company/session so switching accounts cannot reroute messages.
        const context = { company: currentCompanyId, headers: authorizedHeaders() };
        const notify = message => { if (currentCompanyId === context.company) toast(message); };
        const status = whatsappIntegrationStatus || await whatsappApi('status', null, context).catch(() => null);
        if (!status?.connected) {
            notify('Yolcular kaydedildi; kurumsal WhatsApp bağlantısı tamamlanmadığı için kayıt mesajları bekliyor.');
            return;
        }
        const results = await Promise.allSettled(recipients.map(passenger => whatsappApi('welcome', { listId:list.id, passengerId:passenger.id }, context).then(() => true)));
        const sent = results.filter(result => result.status === 'fulfilled' && result.value === true).length;
        const failed = recipients.length - sent;
        notify(failed ? `${sent} yolcuya WhatsApp kayıt mesajı gönderildi; ${failed} mesaj gönderilemedi.` : `${sent} yolcuya WhatsApp kayıt mesajı gönderildi.`);
    }

    async function sendWhatsAppReceipt(listId, passengerId, paymentId, { silent = false } = {}) {
        if (!requirePermission('sendReceiptWhatsApp')) return false;
        try {
            const status = await loadWhatsAppIntegrationStatus();
            if (!status?.connected) throw new Error('Kurumsal WhatsApp bağlantısı henüz tamamlanmadı.');
            const result = await whatsappApi('receipt', { listId, passengerId, paymentId });
            if (!silent) toast(`${result.receiptNo || 'Makbuz'} PDF olarak WhatsApp’tan gönderildi.`);
            return true;
        } catch (error) {
            if (!silent) toast(`PDF makbuz WhatsApp’tan gönderilemedi: ${error.message}`);
            return false;
        }
    }

    async function getUploadConfig() {
        if (getUploadConfig.cache) return getUploadConfig.cache;
        if (location.protocol === 'file:') return null;
        try {
            const res = await fetch(`/api/data?action=upload-config&company=${encodeURIComponent(currentCompanyId)}`, {
                cache: 'no-store',
                headers: authorizedHeaders()
            });
            if (!res.ok) return null;
            const cfg = await res.json();
            if (cfg && cfg.url && cfg.anonKey && cfg.bucket) {
                getUploadConfig.cache = cfg;
                return cfg;
            }
        } catch (e) {
            console.warn('Supabase ayarları alınamadı.', e);
        }
        return null;
    }

    async function uploadImageToSupabase(file, folder) {
        if (!hasAdminCredential()) return null;

        const prepared = await prepareImageBlob(file);
        const originalName = file.name || 'image.jpg';
        const uploadName = prepared.type === 'image/webp'
            ? originalName.replace(/\.[^.]+$/, '') + '.webp'
            : originalName;

        if (location.protocol !== 'file:') {
            try {
                const direct = await fetch('/api/media-upload', {
                    method: 'POST',
                    headers: {
                        ...authorizedHeaders(),
                        'Content-Type': prepared.type || 'image/jpeg',
                        'x-file-name': uploadName,
                        'x-upload-folder': folder || 'uploads'
                    },
                    body: prepared
                });
                if (direct.ok) {
                    const result = await direct.json();
                    if (result && result.url) return result.url;
                }
                if (direct.status !== 404 && direct.status !== 405) {
                    const error = await direct.json().catch(() => ({}));
                    throw new Error(error.error || 'Görsel yüklenemedi.');
                }
            } catch (error) {
                console.warn('Site görsel yüklemesi kullanılamadı, diğer yöntem deneniyor.', error);
            }
        }

        const cfg = await getUploadConfig();
        if (!cfg || !window.supabase) return null;

        const signed = await fetch(`/api/data?action=signed-upload&company=${encodeURIComponent(currentCompanyId)}`, {
            method: 'POST',
            headers: authorizedHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({ filename: uploadName, type: prepared.type, size: prepared.size, folder: folder || 'uploads' })
        });
        if (!signed.ok) throw new Error('Yükleme izni alınamadı. Admin şifreni tekrar gir.');

        const info = await signed.json();
        const client = window.supabase.createClient(cfg.url, cfg.anonKey);

        const { error } = await client.storage.from(info.bucket || cfg.bucket).uploadToSignedUrl(info.path, info.token, prepared, { contentType: prepared.type || 'image/jpeg' });
        if (error) throw error;

        const pub = client.storage.from(info.bucket || cfg.bucket).getPublicUrl(info.path);
        return pub && pub.data && pub.data.publicUrl ? pub.data.publicUrl : null;
    }

    function prepareImageBlob(file) {
        const imageType = String(file && file.type || '').toLowerCase();
        const convertible = imageType === 'image/jpeg' || imageType === 'image/png';
        if (!file || !convertible || file.size <= 350 * 1024) {
            return Promise.resolve(file);
        }
        return new Promise((resolve, reject) => {
            const objectUrl = URL.createObjectURL(file);
            const image = new Image();
            image.onload = () => {
                const maxSide = 1920;
                const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
                const width = Math.max(1, Math.round(image.naturalWidth * scale));
                const height = Math.max(1, Math.round(image.naturalHeight * scale));
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext('2d');
                context.drawImage(image, 0, 0, width, height);
                URL.revokeObjectURL(objectUrl);
                canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('Görsel hazırlanamadı.')), 'image/webp', 0.84);
            };
            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error('Görsel okunamadı.'));
            };
            image.src = objectUrl;
        });
    }

    function fileToDataUrl(file) {
        if (!file || !String(file.type || '').startsWith('image/') || file.size <= 350 * 1024) {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(new Error('Görsel okunamadı.'));
                reader.readAsDataURL(file);
            });
        }
        return new Promise((resolve, reject) => {
            const objectUrl = URL.createObjectURL(file);
            const image = new Image();
            image.onload = () => {
                const maxSide = 1800;
                const scale = Math.min(1, maxSide / Math.max(image.naturalWidth, image.naturalHeight));
                const width = Math.max(1, Math.round(image.naturalWidth * scale));
                const height = Math.max(1, Math.round(image.naturalHeight * scale));
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext('2d');
                context.drawImage(image, 0, 0, width, height);
                URL.revokeObjectURL(objectUrl);
                resolve(canvas.toDataURL('image/webp', 0.84));
            };
            image.onerror = () => {
                URL.revokeObjectURL(objectUrl);
                reject(new Error('Görsel okunamadı.'));
            };
            image.src = objectUrl;
        });
    }

    function parseJson(raw) {
        try { return raw ? JSON.parse(raw) : null; } catch (e) { return null; }
    }

    function dataScore(data) {
        if (!data) return -1;
        const defaults = defaultDataForCompany();
        let score = Number(data._meta && data._meta.updatedAt ? data._meta.updatedAt : 0);
        if (Array.isArray(data.passengerLists) && data.passengerLists.length) score += 500000000000;
        const scoredTours = Array.isArray(data.siteTours) ? data.siteTours : data.tours;
        if (Array.isArray(scoredTours) && JSON.stringify(scoredTours) !== JSON.stringify(defaults.tours)) score += 400000000000;
        if (Array.isArray(data.reviews) && JSON.stringify(data.reviews) !== JSON.stringify(defaults.reviews)) score += 200000000000;
        if (Array.isArray(data.gallery) && JSON.stringify(data.gallery) !== JSON.stringify(defaults.gallery)) score += 100000000000;
        if (Array.isArray(data.staff) && data.staff.length) score += 50000000000;
        if (Array.isArray(data.blogs) && data.blogs.length) score += 25000000000;
        return score;
    }

    function chooseBestData(items) {
        const valid = items.filter(Boolean).map(mergeDefaults);
        if (!valid.length) return defaultDataForCompany();
        valid.sort((a, b) => {
            const stampDifference = Number(b?._meta?.updatedAt || 0) - Number(a?._meta?.updatedAt || 0);
            return stampDifference || (dataScore(b) - dataScore(a));
        });
        return valid[0];
    }

    async function fetchRemoteData(options = {}) {
        if (location.protocol === 'file:') return null;
        try {
            const headers = { 'Cache-Control': 'no-cache', Pragma: 'no-cache' };
            if (options.admin === true) {
                if (!hasAdminCredential()) return null;
                Object.assign(headers, authorizedHeaders());
            }
            const query = options.admin === true
                ? `scope=admin&company=${encodeURIComponent(currentCompanyId)}&ts=${Date.now()}`
                : `ts=${Date.now()}`;
            const res = await fetch(`/api/data?${query}`, {
                cache: 'no-store',
                headers
            });
            if (!res.ok) return null;
            return await res.json();
        } catch (e) {
            return null;
        }
    }

    // Arka planda birleşen başka cihaz değişiklikleri ekrana gelir; açık bir düzenleme varsa bozulmaz,
    // ekran bir sonraki açılışta güncellenir.
    function refreshAfterBackgroundSync() {
        if (!IS_APP_MODE || !adminLoggedIn || typeof document === 'undefined') return;
        if (document.querySelector('dialog[open]')) return;
        if (!workspaceUI?.hasChanges() && !busWorkspace?.isDirty?.()) { renderAdmin(); return; }
        // Başka bir bölümde kaydedilmemiş yazı varken formlar yeniden doldurulmaz; otobüs düzeni kendi
        // kaydedilmemiş planını koruduğu için açıksa yine güncellenir.
        if ($('tab-buses')?.classList.contains('active')) renderBusWorkspace();
    }

    // Gönderim durumu: kaydediliyor / bu cihazda bekliyor (dokununca hemen gönderir) / tamam (gizli).
    function setSyncStatus(status) {
        const box = typeof document !== 'undefined' ? dataSaveStatus : null;
        if (!box) return;
        box.classList.toggle('waiting', status === 'waiting');
        box.hidden = status === 'done';
        const label = status !== 'waiting' ? 'İşleminiz kaydediliyor…'
            : navigator.onLine === false ? 'İnternet yok · değişiklikler bu cihazda kayıtlı, bağlantı gelince gönderilecek'
            : 'Bu cihazda kayıtlı · sunucuya gönderilmeyi bekliyor (dokunun, hemen gönderilsin)';
        box.innerHTML = '<span aria-hidden="true"></span> ' + label;
    }

    async function cacheDataLocally(data) {
        const key = companyCacheKey();
        await idbSet(key, data);
        try { localStorage.setItem(key, JSON.stringify(data)); } catch (e) { }
    }

    function shouldPreserveUnsyncedLocal(remote, local) {
        const remoteStamp = Number(remote?._meta?.updatedAt || 0);
        const localStamp = Number(local?._meta?.updatedAt || 0);
        return Boolean(local?._meta?.pendingSync === true && localStamp > remoteStamp);
    }

    async function loadData() {
        if (page === 'public') {
            const embedded = parseJson(document.getElementById('hazeynPublicData')?.textContent);
            if (embedded && Array.isArray(embedded.tours)) return mergeDefaults(embedded);
        }
        const key = companyCacheKey();
        const local = parseJson(localStorage.getItem(key));
        const indexed = await idbGet(key);
        const remote = page === 'admin' ? null : await fetchRemoteData();
        const bestLocal = chooseBestData([indexed, local]);
        // Sunucu verisi cihazlar arasındaki tek ana kaynaktır. Yalnızca sunucudan
        // daha yeni olduğu kanıtlanan çevrimdışı bir yönetim kaydı geçici olarak
        // korunur; eski cihaz kayıtları merkezi silmeleri geri getiremez.
        const preserveUnsyncedLocal = shouldPreserveUnsyncedLocal(remote, bestLocal);
        const selected = remote
            ? mergeDefaults(preserveUnsyncedLocal ? bestLocal : remote)
            : mergeDefaults(bestLocal);
        await cacheDataLocally(selected);

        return selected;
    }

    async function loadAuthenticatedAdminData() {
        const remote = await fetchRemoteData({ admin: true });
        if (!remote) return false;
        const key = companyCacheKey();
        const local = parseJson(localStorage.getItem(key));
        const indexed = await idbGet(key);
        const bestLocal = chooseBestData([indexed, local]);
        // Bu cihazda gönderilmeyi bekleyen değişiklik varsa sunucu kaydı onu ezmez: cihazdaki kayıt
        // açılır ve arka plandaki gönderim sunucudaki yeni değişikliklerle birleştirerek kaydeder.
        const preserve=IS_APP_MODE?bestLocal?._meta?.pendingSync===true:shouldPreserveUnsyncedLocal(remote,bestLocal);
        state = mergeDefaults(preserve ? bestLocal : remote);
        serverBase=preserve ? await idbGet(key+':server-base') : null;
        if(!preserve){await rememberServerBase(state);await reapplyPaymentOutbox();setTimeout(()=>void flushPaymentOutbox(),0);}
        await cacheDataLocally(state);
        if(preserve&&IS_APP_MODE)setTimeout(()=>void requestSync(),0);
        return true;
    }

    async function refreshPublicData() {
        if (page !== 'public' || publicRefreshInFlight || document.body.classList.contains('modal-open')) return;
        publicRefreshInFlight = true;
        try {
            const remote = await fetchRemoteData();
            if (!remote) return;
            const incoming = mergeDefaults(remote);
            const currentStamp = Number(state?._meta?.updatedAt || 0);
            const incomingStamp = Number(incoming?._meta?.updatedAt || 0);
            if (state?._meta?.pendingSync === true && currentStamp > incomingStamp) return;
            if (incomingStamp === 0 && currentStamp > 0) return;
            if (incomingStamp !== currentStamp || JSON.stringify(incoming.settings) !== JSON.stringify(state?.settings)) {
                state = incoming;
                await cacheDataLocally(state);
                renderPublic();
            }
        } finally {
            publicRefreshInFlight = false;
        }
    }

    function mergeDefaults(data) {
        const d = defaultDataForCompany();
        data = data || {};
        const settings = { ...d.settings, ...(data.settings || {}) };
        delete settings.adminPassword;
        delete settings.password;
        const legacyTours = Array.isArray(data.tours) ? data.tours : d.tours;
        const siteTours = normalizeTours(Array.isArray(data.siteTours) ? data.siteTours : legacyTours).map(t =>
            !IS_APP_MODE && window.hazeynSiteDesign ? window.hazeynSiteDesign(t) : t);
        const accountingTours = normalizeTours(Array.isArray(data.accountingTours) ? data.accountingTours : legacyTours);
        return {
            _meta: { ...d._meta, ...(data._meta || {}) },
            settings: !IS_APP_MODE && window.hazeynSiteSettings ? window.hazeynSiteSettings(settings) : settings,
            tours: clone(IS_APP_MODE ? accountingTours : siteTours),
            siteTours,
            accountingTours,
            reviews: Array.isArray(data.reviews) ? data.reviews : d.reviews,
            gallery: Array.isArray(data.gallery) ? data.gallery : d.gallery,
            staff: Array.isArray(data.staff) ? data.staff : d.staff,
            blogs: currentCompanyId !== 'hazeyn'
                ? (Array.isArray(data.blogs) ? data.blogs : d.blogs)
                : mergeSeoDefaultBlogs(Array.isArray(data.blogs) ? data.blogs : d.blogs),
            passengerLists: normalizePassengerLists(Array.isArray(data.passengerLists) ? data.passengerLists : []),
            deletedTours: Array.isArray(data.deletedTours) ? clone(data.deletedTours) : [],
            tourCosts: normalizeTourCosts(data.tourCosts),
            tourBusPlans: data.tourBusPlans && typeof data.tourBusPlans === 'object' && !Array.isArray(data.tourBusPlans) ? clone(data.tourBusPlans) : {}
        };
    }

    function statePayloadForSave(source) {
        const payload = clone(source || {});
        if (IS_APP_MODE) payload.accountingTours = clone(source.tours || []);
        else payload.siteTours = clone(source.tours || []);
        // Eski muhasebe sürümleri üst düzey `tours` alanını kullanmaya devam eder.
        payload.tours = clone(payload.accountingTours || source.accountingTours || source.tours || []);
        return payload;
    }

    function passengerIdentityKey(passenger) {
        return [passenger?.tc, passenger?.passportNo, normalizeSearchText(passenger?.name), passenger?.birthDate].map(value => String(value || '').trim()).join('|');
    }

    function mergeRemoteAccountingIntoState(remoteData) {
        const remote = mergeDefaults(remoteData);
        (state.passengerLists || []).forEach(localList => {
            const remoteList = (remote.passengerLists || []).find(item => item.id === localList.id);
            if (!remoteList) return;
            (localList.passengers || []).forEach(localPassenger => {
                const identity = passengerIdentityKey(localPassenger);
                const remotePassenger = (remoteList.passengers || []).find(item => item.id === localPassenger.id)
                    || (identity.replace(/\|/g, '') ? (remoteList.passengers || []).find(item => passengerIdentityKey(item) === identity) : null);
                if (remotePassenger?.accounting) localPassenger.accounting = clone(remotePassenger.accounting);
            });
        });
    }

    async function fetchSaveBaseline(company,revision) {
        if(!revision)return null;
        try{
            const response=await fetch('/api/data?scope=admin&action=baseline&company='+encodeURIComponent(company)+'&revision='+encodeURIComponent(revision),{headers:authorizedHeaders(),cache:'no-store'});
            if(!response.ok)return null;
            const data=await response.json();
            return data._meta?.serverRevision===revision?mergeDefaults(data):null;
        }catch(_){return null;}
    }
    async function deviceDraftForBackup() {
        if(state?._meta?.pendingSync)return {company:currentCompanyId,state:clone(state)};
        return await idbGet(companyCacheKey()+':unbased-draft');
    }
    // Makbuz kuyruğu: kesilen ya da iptal edilen her ödeme sunucu onaylayana kadar bu cihazda ayrıca
    // tutulur. Ekran sunucudan yenilense, eski bir taslak bırakılsa bile ödeme yeniden eklenir ve
    // bir sonraki kayıtla gönderilir; kesilmiş makbuz böylece kaybolmaz.
    const paymentOutboxKey = () => companyCacheKey() + ':payment-outbox';
    async function readPaymentOutbox() { return (await idbGet(paymentOutboxKey())) || []; }
    async function queuePaymentOps(ops) {
        if (!IS_APP_MODE || !ops.length) return;
        const key = op => op.kind + ':' + op.payment.id, queued = await readPaymentOutbox(), known = new Set(queued.map(key));
        await idbSet(paymentOutboxKey(), [...queued, ...ops.filter(op => !known.has(key(op)))]);
    }
    // 'done': kayıtta zaten var; 'pending': eklenebilir; 'missing': yolcu ya da ödeme bulunamadı.
    function paymentOpStatus(data, op) {
        const passenger = (data?.passengerLists || []).find(list => list.id === op.listId)?.passengers?.find(item => item.id === op.passengerId);
        if (!passenger) return 'missing';
        const found = (passenger.accounting?.payments || []).find(item => item.id === op.payment.id);
        if (op.kind === 'void') return !found ? 'missing' : found.voided ? 'done' : 'pending';
        return found ? 'done' : 'pending';
    }
    function applyPaymentOp(data, op) {
        const passenger = data.passengerLists.find(list => list.id === op.listId).passengers.find(item => item.id === op.passengerId);
        const accounting = passenger.accounting = { agreedPrice: '', currency: '', priceSource: 'room', ...(passenger.accounting || {}) };
        accounting.payments = [...(accounting.payments || [])];
        if (op.kind === 'void') { const index = accounting.payments.findIndex(item => item.id === op.payment.id); accounting.payments[index] = { ...accounting.payments[index], voided: true, voidedAt: op.voidedAt, voidedBy: clone(op.voidedBy) }; return; }
        if (!accounting.payments.length && op.currency) accounting.currency = op.currency;
        if (!accounting.agreedPrice && op.agreedPrice) { accounting.agreedPrice = op.agreedPrice; accounting.priceSource = op.priceSource || accounting.priceSource; }
        accounting.payments.push(clone(op.payment));
    }
    // Bırakılan bir taslakta olup sunucuda olmayan makbuzlar kuyruğa alınır.
    function paymentOpsMissingFrom(draft, remote) {
        const ops = [];
        (draft?.passengerLists || []).forEach(list => (list.passengers || []).forEach(passenger => (passenger.accounting?.payments || []).forEach(payment => {
            const base = { listId: list.id, passengerId: passenger.id };
            const add = { ...base, kind: 'add', payment: clone(payment), currency: passenger.accounting.currency, agreedPrice: passenger.accounting.agreedPrice, priceSource: passenger.accounting.priceSource };
            if (paymentOpStatus(remote, add) === 'pending') ops.push(add);
            else if (payment.voided) { const cancel = { ...base, kind: 'void', payment: { id: payment.id }, voidedAt: payment.voidedAt, voidedBy: clone(payment.voidedBy) }; if (paymentOpStatus(remote, cancel) === 'pending') ops.push(cancel); }
        })));
        return ops;
    }
    // Kuyruktakileri ekrandaki kayda ekler. Yerel kayıtta görünmesi sunucu onayı değildir;
    // işlem yalnız başarılı kayıt sonrası prunePaymentOutbox ile kuyruktan çıkarılır.
    async function reapplyPaymentOutbox() {
        const queued = await readPaymentOutbox();
        if (!queued.length) return false;
        let applied = false;
        for (const op of queued) {
            if (paymentOpStatus(state, op) === 'pending') { applyPaymentOp(state, op); applied = true; }
        }
        return applied;
    }
    async function prunePaymentOutbox(confirmed = state) {
        const queued = await readPaymentOutbox();
        if (queued.length) await idbSet(paymentOutboxKey(), queued.filter(op => paymentOpStatus(confirmed, op) !== 'done'));
    }
    async function flushPaymentOutbox() {
        if (!IS_APP_MODE || state?._meta?.pendingSync || !hasPermission('recordPayments')) return;
        await reapplyPaymentOutbox();
        if (!(await readPaymentOutbox()).some(op => paymentOpStatus(state, op) !== 'missing')) return;
        renderAccounting(accountingSearchQuery);
        if (await saveData({ keepLocalAccounting: true })) toast('Bu cihazda bekleyen makbuzlar sunucuya kaydedildi.');
    }
    // Kayıt önce bu cihaza yazılır ve hemen tamamlanmış sayılır; sunucuya gönderim arka planda yapılır.
    // İnternet yoksa ya da yavaşsa değişiklik cihazda bekler ve bağlantı gelince kendiliğinden gönderilir.
    // Aynı anda başka cihazda yapılan değişikliklerle alan alan birleştirilir: eklenenler ve farklı
    // alanlar ikisinden de korunur, aynı alanda son kaydeden geçerli olur, değiştirilmiş bir kayıt
    // başka cihazdan silinmez. Hiçbir kayıt çakışma yüzünden bekletilmez.
    const SYNC_WAIT_MS = 1500, STALE_DRAFT_MS = 24 * 60 * 60 * 1000;
    let syncRun = null, syncRetryTimer = 0, syncFailures = 0, syncOperationBase = null, syncBroughtRemote = false;
    async function saveData(options = {}) {
        if (!IS_APP_MODE) return persistData(options);
        delete state.settings.adminPassword; delete state.settings.password;
        const now = Date.now(), wasPending = state._meta?.pendingSync === true;
        state._meta = { ...(state._meta || {}), pendingSync: true, pendingSince: wasPending ? (state._meta.pendingSince || now) : now, updatedAt: Math.max(now, Number(state._meta?.updatedAt || 0) + 1) };
        if (options.operationBase && !syncOperationBase) syncOperationBase = clone(options.operationBase);
        await cacheDataLocally(state);
        // Sunucu hızlı yanıt verirse onaylı kayıt ekrana gelir; yavaşsa işlem cihazdaki kayıtla devam eder.
        let timer;
        const result = await Promise.race([requestSync(), new Promise(resolve => { timer = setTimeout(() => resolve('later'), SYNC_WAIT_MS); })]);
        clearTimeout(timer);
        return result !== 'rejected';
    }
    function requestSync() {
        if (!IS_APP_MODE || !state?._meta?.pendingSync) return Promise.resolve('saved');
        if (syncRun) return syncRun;
        clearTimeout(syncRetryTimer);
        setSyncStatus('sending');
        saveData.pending = 1;
        syncRun = (async () => {
            let result = 'saved';
            // Gönderim sürerken yeni kayıt yapıldıysa (bekleyen işaret yeniden konduysa) bir tur daha gönderilir.
            for (let round = 0; round < 5; round++) {
                result = await syncOnce();
                if (!['saved', 'unbased'].includes(result) || !state?._meta?.pendingSync) break;
            }
            return result;
        })().catch(error => { console.error(error); return 'offline'; }).then(result => { syncRun = null; saveData.pending = 0; afterSync(result); return result; });
        return syncRun;
    }
    function afterSync(result) {
        if (syncBroughtRemote) { syncBroughtRemote = false; refreshAfterBackgroundSync(); }
        if (!state?._meta?.pendingSync) { syncFailures = 0; setSyncStatus('done'); return; }
        // Bağlantı yoksa gönderim 5 sn, 10 sn, 20 sn… en çok 1 dakika arayla kendiliğinden yeniden denenir.
        syncFailures = result === 'offline' ? syncFailures + 1 : 1;
        clearTimeout(syncRetryTimer);
        syncRetryTimer = setTimeout(() => void requestSync(), Math.min(60000, 5000 * 2 ** Math.min(syncFailures - 1, 4)));
        setSyncStatus('waiting');
    }
    // Gönderim sürerken yapılan yeni değişiklikler kaybolmaz: sunucunun onayladığı kaydın üstüne yeniden uygulanır.
    async function adoptServer(intent, confirmed) {
        // Sunucunun kaydı gönderilenden farklıysa başka cihazların değişiklikleri de gelmiştir.
        if (!window.TurizmStateSync.sameData(intent, confirmed)) syncBroughtRemote = true;
        if (window.TurizmStateSync.sameData(intent, state)) state = confirmed;
        else {
            const merged = window.TurizmStateSync.merge(intent, state, confirmed, { resolve: 'local' });
            state = merged.state;
            state._meta = { ...(confirmed._meta || {}), pendingSync: true, pendingSince: Date.now(), updatedAt: Math.max(Date.now(), Number(confirmed._meta?.updatedAt || 0) + 1) };
        }
        await rememberServerBase(confirmed); await cacheDataLocally(state); await prunePaymentOutbox(confirmed);
        window.dispatchEvent(new Event('turizm-data-saved'));
        return 'saved';
    }
    // Karşılaştırılacak önceki sunucu sürümü olmayan eski taslak: taslak yedeklenir, makbuzları kuyruğa
    // alınır ve güncel kayıt açılır. Eski taslak sunucudaki silmeleri geri getiremez.
    async function adoptUnbased(intent, latest) {
        await idbSet(companyCacheKey() + ':unbased-draft', { company: currentCompanyId, state: intent, createdAt: new Date().toISOString() });
        await queuePaymentOps(paymentOpsMissingFrom(intent, latest));
        state = latest; await rememberServerBase(latest);
        if (await reapplyPaymentOutbox()) state._meta = { ...state._meta, pendingSync: true, pendingSince: Date.now(), updatedAt: Math.max(Date.now(), Number(state._meta?.updatedAt || 0) + 1) };
        await cacheDataLocally(state);
        toast('Bu cihazdaki eski taslak güncel kayıtla karşılaştırılamadı. Taslak yedeklendi, güncel kayıt açıldı; makbuzlar korunur.', () => { openRecovery(); return '#exportBtn'; });
        return 'unbased';
    }
    // Sunucu değişikliği yetki ya da doğrulama nedeniyle kabul etmezse sonsuza kadar denenmez:
    // cihazdaki kayıt yedeklenir ve son onaylı kayda dönülür.
    async function rejectDraft(message) {
        const draft = clone(state), remote = serverBase ? clone(serverBase) : mergeDefaults(await fetchRemoteData({ admin: true }) || draft);
        await idbSet(companyCacheKey() + ':unbased-draft', { company: currentCompanyId, state: draft, createdAt: new Date().toISOString(), reason: message });
        await queuePaymentOps(paymentOpsMissingFrom(draft, remote));
        state = remote; syncOperationBase = null; await cacheDataLocally(state);
        toast(message + ' Değişiklik geri alındı; cihaz taslağı Yedek ve kurtarma bölümünde saklandı.', () => { openRecovery(); return '#exportBtn'; });
        return 'rejected';
    }
    async function syncOnce() {
        const intent = clone(state), company = currentCompanyId;
        let base = serverBase && serverBase._meta?.serverRevision === intent._meta?.serverRevision ? clone(serverBase) : null;
        let isolated = false, details = [];
        for (let attempt = 0; attempt < 3; attempt++) {
            // Yeni bir kayıt, onaylı sürümle doğrudan gönderilir (sunucu sürüm kontrolü yapar). Daha önce
            // gönderilemeyen bir taslak ise önce sunucudaki güncel kaydı okur.
            const fastWrite = attempt === 0 && base && syncFailures === 0 && !window.TurizmStateSync.sameData(intent, base);
            const raw = fastWrite ? base : await fetchRemoteData({ admin: true });
            if (company !== currentCompanyId) return 'saved';
            if (!raw) return 'offline';
            const latest = mergeDefaults(raw);
            let candidate = clone(intent);
            if (window.TurizmStateSync.sameData(intent, latest) || (base && !isolated && window.TurizmStateSync.sameData(intent, base))) return adoptServer(intent, latest);
            if (intent._meta?.serverRevision !== latest._meta?.serverRevision) {
                if (!base) base = await fetchSaveBaseline(company, intent._meta?.serverRevision);
                if (company !== currentCompanyId) return 'saved';
                if (!base && syncOperationBase) {
                    // Yalnız onaylanan işlem yeniden uygulanır; izlenmeyen eski taslak sunucudaki başka kayıtları ezemez.
                    base = clone(syncOperationBase); isolated = true;
                    await idbSet(companyCacheKey() + ':unbased-draft', { company, state: intent, createdAt: new Date().toISOString() });
                }
                if (!base) return adoptUnbased(intent, latest);
                // Bir günden eski bekleyen taslakta aynı alan çakışırsa sunucudaki daha yeni değer kalır.
                const stale = Date.now() - Number(intent._meta?.pendingSince || Date.now()) > STALE_DRAFT_MS;
                const merged = window.TurizmStateSync.merge(base, intent, latest, { resolve: stale ? 'remote' : 'local' });
                details = merged.details || [];
                candidate = merged.state;
            }
            candidate._meta = { ...latest._meta, updatedAt: Math.max(Date.now(), Number(latest._meta?.updatedAt || 0) + 1), pendingSync: false };
            delete candidate._meta.pendingSince;
            const payload = statePayloadForSave(candidate);
            let response, saved;
            try {
                response = await fetch('/api/data?company=' + encodeURIComponent(company), { method: 'POST', headers: authorizedHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(payload) });
                saved = await response.json();
            } catch (_) { return 'offline'; }
            if (response.status === 409 && attempt < 2) continue;
            if (response.status === 409 || response.status >= 500) return 'offline';
            if (!response.ok) return rejectDraft(saved.error || 'Sunucu bu değişikliği kabul etmedi.');
            if (company !== currentCompanyId) return 'saved';
            if (!saved.revision) return 'offline';
            payload._meta.serverRevision = saved.revision;
            syncOperationBase = null;
            if (details.length) await noteSyncConflicts(details);
            return adoptServer(intent, mergeDefaults(saved.state || payload));
        }
        return 'offline';
    }
    // Aynı alanda iki cihazın değişikliği birleştiğinde kullanıcıya söylenir; ezilen değerler bu cihazda
    // son 200 kayıtlık bir listede tutulur (sunucu her kayıttan önce ayrıca kurtarma kopyası alır).
    async function noteSyncConflicts(details) {
        const key = companyCacheKey() + ':sync-conflicts', previous = (await idbGet(key)) || [];
        await idbSet(key, [...previous, ...details.map(item => ({ ...item, at: new Date().toISOString() }))].slice(-200));
        const kept = details.filter(item => item.kept === 'existing').length;
        toast(kept
            ? 'Başka bir cihazda değiştirilen kayıt silinmedi; değişiklikler birleştirildi.'
            : 'Aynı kayıt başka bir cihazda da değiştirilmişti. Değişiklikler birleştirildi; aynı alanda son kaydedilen geçerli.');
    }
    async function persistData(options = {}) { return saveLegacyData(options); }

    async function saveLegacyData(options = {}) {
        if (state && state.settings) {
            delete state.settings.adminPassword;
            delete state.settings.password;
        }
        if (location.protocol !== 'file:' && hasAdminCredential()) {
            const latest = await fetchRemoteData({ admin: true });
            if (latest) {
                if(IS_APP_MODE && state?._meta?.serverRevision !== undefined && state._meta.serverRevision !== latest._meta?.serverRevision){
                    state._meta={...state._meta,pendingSync:true};await cacheDataLocally(state);
                    showAppError('Bu kayıt başka bir cihazda değişti. Ekrandaki değişiklikler korundu. Önce yedeğinizi indirin; ardından Senkronize Et ile güncel kaydı açın.');return false;
                }
                const remoteStamp = Number(latest?._meta?.updatedAt || 0);
                const localStamp = Number(state?._meta?.updatedAt || 0);
                if(IS_APP_MODE && state?._meta?.serverRevision === undefined){
                    if(state?._meta?.pendingSync || remoteStamp!==localStamp){
                        state._meta={...state._meta,pendingSync:true};await cacheDataLocally(state);
                        showAppError('Bu cihazdaki kayıt eski sürümden kalmış. Önce yedeğini indirin; Senkronize Et ile güncel veriyi alın.');return false;
                    }
                    state._meta={...state._meta,serverRevision:latest._meta?.serverRevision||''};
                }
                if (remoteStamp > localStamp) {
                    state._meta={...state._meta,pendingSync:true};await cacheDataLocally(state);
                    showAppError('Başka bir bilgisayarda daha yeni bir değişiklik yapıldı. Veri kaybını önlemek için bu kayıt gönderilmedi. “Senkronize Et” düğmesine basıp güncel veriyi aldıktan sonra işlemi tekrar yap.');
                    return false;
                }
                if (IS_APP_MODE && !options.keepLocalAccounting && state?._meta?.pendingSync !== true) mergeRemoteAccountingIntoState(latest);
            }
        }
        state._meta = { ...(state._meta || {}), updatedAt: Math.max(Date.now(), Number(state?._meta?.updatedAt || 0) + 1), pendingSync: true };
        await cacheDataLocally(state);

        if (location.protocol !== 'file:') {
            try {
                const syncedState = statePayloadForSave(state);
                syncedState._meta = { ...(syncedState._meta || {}), pendingSync: false };
                const res = await fetch(`/api/data?company=${encodeURIComponent(currentCompanyId)}`, { method: 'POST', headers: authorizedHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(syncedState) });
                if (!res.ok) {
                    const details = await res.json().catch(() => ({}));
                    throw new Error(details.error || 'Sunucu kaydı başarısız');
                }
                const saved = await res.json();
                syncedState._meta.serverRevision = saved.revision;
                state = mergeDefaults(syncedState);
                await cacheDataLocally(state);
                if(IS_APP_MODE)window.dispatchEvent(new Event('turizm-data-saved'));
                return true;
            } catch (e) {
                console.warn('Sunucu kaydı yapılamadı; IndexedDB kaydı kullanıldı.', e);
                showAppError((e.message || 'Sunucu kaydı başarısız.') + ' Değişiklikler bu cihazda korundu.');
                return false;
            }
        }
        return true;
    }

    function getHeroBanners() {
        const s = state.settings || {};
        const list = Array.isArray(s.heroBanners) ? s.heroBanners : [];
        const cleaned = list.map((b, i) => ({
            id: b.id || ('hb' + i),
            image: String(b.image || '').trim() || 'assets/hero.svg',
            title: String(b.title || '').trim() || s.heroTitle || DEFAULT_DATA.settings.heroTitle,
            subtitle: String(b.subtitle || '').trim() || s.heroSubtitle || DEFAULT_DATA.settings.heroSubtitle,
            textColor: String(b.textColor || '').trim() || '#ffffff',
            textPosition: ['left', 'center', 'right'].includes(b.textPosition) ? b.textPosition : 'left'
        })).filter(b => b.image || b.title || b.subtitle);

        return cleaned.length ? cleaned : [{ id: 'hb-default', image: 'assets/hero.svg', title: s.heroTitle || DEFAULT_DATA.settings.heroTitle, subtitle: s.heroSubtitle || DEFAULT_DATA.settings.heroSubtitle, textColor: '#ffffff', textPosition: 'left' }];
    }

    function setHeroText(banner) {
        const copy = document.querySelector('.hero-copy');
        const title = $('heroTitle');
        const subtitle = $('heroSubtitle');

        if (title) title.textContent = banner.title || '';
        if (subtitle) subtitle.textContent = banner.subtitle || '';

        if (copy) {
            copy.classList.remove('hero-pos-left', 'hero-pos-center', 'hero-pos-right');
            copy.classList.add('hero-pos-' + (banner.textPosition || 'left'));
            copy.style.color = banner.textColor || '#ffffff';
        }
        if (title) title.style.color = banner.textColor || '#ffffff';
        if (subtitle) subtitle.style.color = banner.textColor || '#ffffff';
    }

    function showHeroBanner(index) {
        const banners = getHeroBanners();
        if (!banners.length) return;
        heroSlideIndex = ((index % banners.length) + banners.length) % banners.length;
        document.querySelectorAll('.hero-slide').forEach((el, i) => {
            const relative = (i - heroSlideIndex + banners.length) % banners.length;
            el.classList.toggle('active', relative === 0);
            el.classList.toggle('next', banners.length > 1 && relative === 1);
            el.classList.toggle('prev', banners.length > 1 && relative === banners.length - 1);
        });
        setHeroText(banners[heroSlideIndex]);
    }

    function restartHeroTimer() {
        if (heroTimer) clearInterval(heroTimer);
        heroTimer = null;
        const banners = getHeroBanners();
        const mode = (state.settings && state.settings.heroMode) || 'single';
        if (mode === 'slider' && banners.length > 1) {
            heroTimer = setInterval(() => showHeroBanner(heroSlideIndex + 1), 5500);
        }
    }

    function renderHeroBanners() {
        const bg = document.querySelector('.hero-bg');
        if (!bg) return;

        const banners = getHeroBanners();
        bg.innerHTML = banners.map((b, i) => `<div class="hero-slide ${i === 0 ? 'active' : ''}" style="background-image:url('${escapeHtml(b.image)}')"></div>`).join('');

        showHeroBanner(0);

        restartHeroTimer();
    }

    function applyPageHeroSettings() {
        const s = state.settings || {};
        const staffHero = $('staffPageHero');
        if (staffHero) {
            const image = String(!s.staffBannerImage || /(?:^|\/)hero\.svg$/.test(s.staffBannerImage) ? '/assets/umre-madinah-night.png' : s.staffBannerImage).replace(/["\\\n\r]/g, '');
            staffHero.style.backgroundImage = `linear-gradient(135deg,rgba(8,8,10,.9),rgba(22,22,24,.55)),url("${image}")`;
            if ($('staffBannerKicker')) $('staffBannerKicker').textContent = s.staffBannerKicker || DEFAULT_DATA.settings.staffBannerKicker;
            if ($('staffBannerTitle')) $('staffBannerTitle').textContent = s.staffBannerTitle || DEFAULT_DATA.settings.staffBannerTitle;
            if ($('staffBannerSubtitle')) $('staffBannerSubtitle').textContent = s.staffBannerSubtitle || DEFAULT_DATA.settings.staffBannerSubtitle;
            if ($('staffBannerSubtitle')?.textContent.includes('tanıtabilirsiniz')) $('staffBannerSubtitle').textContent = 'İlk hazırlıktan dönüş yolculuğuna kadar yanınızda olan hocalarımız ve kafile ekibimizle tanışın.';
        }

        const blogHero = $('blogPageHero');
        if (blogHero) {
            const image = String(!s.blogBannerImage || /(?:^|\/)hero\.svg$/.test(s.blogBannerImage) ? '/assets/umre-makkah-sunrise.png' : s.blogBannerImage).replace(/["\\\n\r]/g, '');
            blogHero.style.backgroundImage = `linear-gradient(135deg,rgba(8,8,10,.9),rgba(72,48,10,.58)),url("${image}")`;
            if ($('blogBannerKicker')) $('blogBannerKicker').textContent = s.blogBannerKicker || DEFAULT_DATA.settings.blogBannerKicker;
            if ($('blogBannerTitle')) $('blogBannerTitle').textContent = s.blogBannerTitle || DEFAULT_DATA.settings.blogBannerTitle;
            if ($('blogBannerSubtitle')) $('blogBannerSubtitle').textContent = s.blogBannerSubtitle || DEFAULT_DATA.settings.blogBannerSubtitle;
            if ($('blogBannerSubtitle')?.textContent.includes('yayınlayabilirsiniz')) $('blogBannerSubtitle').textContent = 'Niyetinizden yolculuğunuza: hazırlık listeleri, umre rehberi ve merak ettiğiniz soruların cevapları bir arada.';
        }
    }

    function sanitizeSearchConsoleVerification(value) {
        const raw = String(value || '').trim();
        const pastedMetaContent = raw.match(/content\s*=\s*(["'])(.*?)\1/i);
        const token = pastedMetaContent ? pastedMetaContent[2] : raw;
        return token.replace(/[^A-Za-z0-9._:=+\/-]/g, '').slice(0, 256);
    }

    function applySearchConsoleVerification() {
        const normalizedPath = (location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
        if (!['/', '/tr', '/index.html'].includes(normalizedPath)) return;

        const token = sanitizeSearchConsoleVerification(state?.settings?.searchConsoleVerification);
        let meta = document.head.querySelector('meta[name="google-site-verification"]');
        if (!token) {
            if (meta?.dataset.hazeynRuntime === '1') meta.remove();
            return;
        }
        if (!meta) {
            meta = document.createElement('meta');
            meta.name = 'google-site-verification';
            meta.dataset.hazeynRuntime = '1';
            document.head.appendChild(meta);
        }
        meta.content = token;
    }

    function applySettings() {
        const s = state.settings;
        applySearchConsoleVerification();
        document.querySelectorAll('.phone-link').forEach(a => { a.href = 'tel:' + normalizePhone(s.phone); });
        document.querySelectorAll('.whatsapp-link').forEach(a => { a.href = 'https://wa.me/' + normalizePhone(s.whatsapp); });

        const instagramUser = String(s.instagram || 'hazeynturizm').replace('@', '').trim() || 'hazeynturizm';
        document.querySelectorAll('.instagram-link').forEach(a => { a.href = 'https://www.instagram.com/' + instagramUser + '/'; });

        const instagramText = $('instagramText');
        if (instagramText) instagramText.textContent = '@' + instagramUser;

        const footerInstagramText = $('footerInstagramText');
        if (footerInstagramText) footerInstagramText.textContent = '@' + instagramUser;

        renderHeroBanners();
        applyPageHeroSettings();

        const phoneText = $('phoneText');
        if (phoneText) phoneText.textContent = s.phone;

        const addressText = $('addressText');
        if (addressText) addressText.textContent = s.address;

        const year = $('year');
        if (year) year.textContent = new Date().getFullYear();
    }

    function tourCard(t) {
        t = normalizeTour(t);
        if (t.type === 'umre' && window.hazeynTourCard) return window.hazeynTourCard(t);
        t.image = window.umreVisual ? window.umreVisual(t, t.image) : t.image;
        const departure = formatDateTR(t.departureDate);
        const duration = durationLabel(t);
        const departureLabel = departureCityLabel(t);
        const cardText = t.type === 'umre' ? formatPerPersonPrice(startingPriceValue(t)) : (String(t.cardText || '').trim() || pricePreview(t));
        const hotelText = [t.mekkeHotelName ? `Mekke: ${t.mekkeHotelName}` : '', t.medineHotelName ? `Medine: ${t.medineHotelName}` : ''].filter(Boolean).join('\n') || t.hotels || '';
        const slug = t.slug || defaultTourSlug(t);
        return `<article class="tour-card reveal" data-program-id="${escapeHtml(t.id)}" data-program-title="${escapeHtml(t.title)}" data-program-slug="${escapeHtml(slug)}">
        <div class="tour-img"><img src="${escapeHtml(t.image || 'assets/hotel.svg')}" alt="${escapeHtml(t.title)}" loading="lazy" decoding="async" onerror="this.src='assets/hotel.svg'"><span class="tour-tag">${escapeHtml(t.tag || capacityLabel(t) || 'Program')}</span></div>
        <div class="tour-body">
            <h3>${escapeHtml(t.title)}</h3>
            <div class="tour-meta">${departure ? `<span>📅 ${escapeHtml(departure)}</span>` : ''}${duration ? `<span>◷ ${escapeHtml(duration)}</span>` : ''}<span>✈ ${escapeHtml(departureLabel)}</span></div>
            <div class="tour-hotels">${escapeHtml(hotelText)}</div>
            <div class="tour-bottom"><span class="price tour-price-block">${t.type === 'umre' ? '<small>Başlangıç fiyatı</small>' : ''}<strong>${escapeHtml(cardText)}</strong></span><a class="small-btn" data-program-link data-track="program_click" data-program-id="${escapeHtml(t.id)}" data-program-title="${escapeHtml(t.title)}" data-program-slug="${escapeHtml(slug)}" href="/${encodeURIComponent(slug)}">Programı İncele <span aria-hidden="true">→</span></a></div>
        </div>
    </article>`;
    }

    function renderTourGroup(type, targetId, limit) {
        const target = $(targetId);
        if (!target) return;
        const today = new Date(); today.setHours(0, 0, 0, 0);
        const list = state.tours.filter(t => t.type === type && t.published !== false && normalizedTourStatus(t) !== 'draft' && (type !== 'umre' || (normalizedTourStatus(t) === 'active' && (!parseLocalDate(t.departureDate) || parseLocalDate(t.departureDate) >= today)))).sort((a, b) => String(a.departureDate || '9999-12-31').localeCompare(String(b.departureDate || '9999-12-31'))).slice(0, limit || 50);
        target.innerHTML = list.map(tourCard).join('');
        const optionalGroup = target.closest('.optional-tour-group');
        if (optionalGroup) optionalGroup.hidden = list.length === 0;
        const extraTours = $('extraToursSection');
        if (extraTours) {
            const visibleCount = ['hac', 'yurtici'].filter(groupType => state.tours.some(t => t.type === groupType && normalizedTourStatus(t) !== 'draft')).length;
            extraTours.hidden = visibleCount === 0;
            extraTours.classList.toggle('single-tour-group', visibleCount === 1);
        }
    }

    function renderReviews() {
        const target = $('reviewMarquee');
        if (!target) return;
        const reviews = state.reviews.length ? state.reviews : DEFAULT_DATA.reviews;
        const loopReviews = Array.from({ length: Math.max(2, Math.ceil(8 / Math.max(1, reviews.length))) }, () => reviews).flat();
        const cards = loopReviews.map(r => `<article class="review-card"><div class="stars">${stars(r.stars)}</div><p>“${escapeHtml(r.text)}”</p><b>${escapeHtml(r.name)}</b><small>Google yorumu</small></article>`).join('');
        target.innerHTML = `<div class="review-track"><div class="review-group">${cards}</div><div class="review-group" aria-hidden="true">${cards}</div></div>`;
    }

    function renderGallery() {
        const target = $('galleryGrid');
        if (!target) return;
        const list = state.gallery.length ? state.gallery : DEFAULT_DATA.gallery;
        target.classList.add('gallery-marquee');
        const cards = list.map((g, i) => `<figure class="gallery-item reveal" data-gallery-index="${i}" tabindex="0" role="button" aria-label="${escapeHtml(g.title)} görselini büyüt"><img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)}" loading="lazy" decoding="async" onerror="this.src='assets/hero.svg'"><span>${escapeHtml(g.title)}</span></figure>`).join('');
        target.innerHTML = `<div class="gallery-track">${cards}${cards}</div>`;
    }

    function renderStaff() {
        const target = $('staffGrid');
        if (!target) return;
        const list = state.staff && state.staff.length ? state.staff : DEFAULT_DATA.staff;
        target.innerHTML = list.map(s => `<article class="staff-card reveal"><div class="staff-photo"><img src="${escapeHtml(s.image || 'assets/icon.png')}" alt="${escapeHtml(s.name)}" loading="lazy" decoding="async" onerror="this.src='assets/icon.png'"></div><div><span>${escapeHtml(s.role || `${currentCompany().shortName} Ekibi`)}</span><h3>${escapeHtml(s.name || '')}</h3><p>${escapeHtml(s.bio || '')}</p></div></article>`).join('');
    }

    let blogPage = 1;
    function renderBlogs() {
        const target = $('blogGrid');
        if (!target) return;
        const fold = value => String(value || '').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
        const query = fold($('blogSearch')?.value).trim();
        const terms = query.split(/\s+/).filter(Boolean);
        const list = mergeSeoDefaultBlogs(state.blogs && state.blogs.length ? state.blogs : DEFAULT_DATA.blogs).map(normalizeBlog).filter(b => {
            const text = fold([b.title,b.category,b.summary,b.content,b.keywords].join(' '));
            return terms.every(term => text.includes(term));
        });
        const count = Math.max(1, Math.ceil(list.length / 6));
        blogPage = Math.min(blogPage, count);
        target.innerHTML = list.slice((blogPage - 1) * 6, blogPage * 6).map(b => `<a class="blog-card reveal" href="/rehber/${escapeHtml(b.slug)}"><span>${escapeHtml(b.category || 'Merak Edilenler')}</span><h3>${escapeHtml(b.title || '')}</h3><p>${escapeHtml(b.summary || firstLine(b.content) || '')}</p><span class="text-btn">Devamını Oku →</span></a>`).join('') || '<p class="blog-empty">Bu aramayla eşleşen yazı bulunamadı. Başka bir kelime deneyin veya aramayı temizleyin.</p>';
        if ($('blogSearchStatus')) $('blogSearchStatus').textContent = `${list.length} yazı${list.length ? ` · Sayfa ${blogPage} / ${count}` : ''}`;
        const pagination = $('blogPagination');
        if (pagination) {
            pagination.innerHTML = count > 1 ? `<button type="button" data-blog-page="${blogPage-1}" ${blogPage === 1 ? 'disabled' : ''}>← Önceki</button>` + Array.from({length:count}, (_,i) => `<button type="button" data-blog-page="${i+1}" ${blogPage === i+1 ? 'aria-current="page"' : ''}>${i+1}</button>`).join('') + `<button type="button" data-blog-page="${blogPage+1}" ${blogPage === count ? 'disabled' : ''}>Sonraki →</button>` : '';
            pagination.onclick = event => {
                const button = event.target.closest('[data-blog-page]');
                if (!button || button.disabled) return;
                blogPage = Number(button.dataset.blogPage);
                renderBlogs();
                $('blogTools')?.scrollIntoView({block:'start', behavior:'instant'});
                pagination.querySelector('[aria-current="page"]')?.focus({preventScroll:true});
            };
        }
        if ($('blogSearch')) $('blogSearch').oninput = () => {blogPage = 1;renderBlogs();};
        if ($('blogSearchClear')) $('blogSearchClear').onclick = () => {$('blogSearch').value = '';blogPage = 1;renderBlogs();$('blogSearch').focus();};
        document.querySelectorAll('[data-blog-keyword]').forEach(button => {
            button.setAttribute('aria-pressed', String(fold(button.dataset.blogKeyword) === query));
            button.onclick = () => {$('blogSearch').value = button.dataset.blogKeyword;blogPage = 1;renderBlogs();};
        });
        requestAnimationFrame(initScrollReveals);
    }

    function setModalOpen(open) {
        const modal = $('tourModal');
        if (!modal) return;
        modal.classList.toggle('open', Boolean(open));
        modal.setAttribute('aria-hidden', open ? 'false' : 'true');
        document.body.classList.toggle('modal-open', Boolean(open));
        if (!open) {
            const card = modal.querySelector('.modal-card');
            if (card) card.classList.remove('gallery-modal-card', 'blog-modal-card', 'tour-detail-modal-card');
        }
    }

    function setModalMode(mode) {
        const card = $('tourModal')?.querySelector('.modal-card');
        if (!card) return;
        card.classList.remove('gallery-modal-card', 'blog-modal-card', 'tour-detail-modal-card');
        if (mode) card.classList.add(`${mode}-modal-card`);
    }

    function openBlogModal(id) {
        const list = state.blogs && state.blogs.length ? state.blogs : DEFAULT_DATA.blogs;
        const b = list.find(x => x.id === id);
        if (!b) return;
        setModalMode('blog');
        $('modalBody').innerHTML = `<div class="modal-content blog-modal">${b.image ? `<img src="${escapeHtml(b.image)}" alt="${escapeHtml(b.title)}" onerror="this.style.display='none'">` : ''}<div><span class="section-kicker">${escapeHtml(b.category || 'Merak Edilenler')}</span><h2>${escapeHtml(b.title || '')}</h2><p class="blog-summary">${escapeHtml(b.summary || '')}</p><div class="blog-content">${escapeHtml(b.content || '').replace(/\n/g, '<br>')}</div></div></div>`;
        setModalOpen(true);
    }

    function fitGalleryStageToImage(image) {
        const stage = image?.closest('.gallery-stage');
        if (!stage || !image.naturalWidth || !image.naturalHeight) return;
        const maxWidth = Math.min(window.innerWidth * 0.94, 1280);
        const maxHeight = Math.min(window.innerHeight * 0.78, 780);
        const scale = Math.min(maxWidth / image.naturalWidth, maxHeight / image.naturalHeight, 1);
        stage.style.width = `${Math.max(280, Math.round(image.naturalWidth * scale))}px`;
        stage.style.height = `${Math.max(220, Math.round(image.naturalHeight * scale))}px`;
    }

    function openGalleryModal(index) {
        const list = state.gallery.length ? state.gallery : DEFAULT_DATA.gallery;
        if (!list.length) return;
        const n = Number(index);
        currentGalleryIndex = Number.isFinite(n) ? ((n % list.length) + list.length) % list.length : 0;
        const g = list[currentGalleryIndex];
        const prev = list[(currentGalleryIndex - 1 + list.length) % list.length];
        const next = list[(currentGalleryIndex + 1) % list.length];
        if (!g) return;
        setModalMode('gallery');
        $('modalBody').innerHTML = `<div class="image-viewer gallery-viewer">
        <div class="gallery-stage">
            <div class="gallery-strip">
                ${[prev, g, next].map((item, itemIndex) => `<div class="gallery-slide"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" draggable="false" ${itemIndex === 1 ? 'data-gallery-current' : ''} onerror="this.src='assets/hero.svg'"></div>`).join('')}
            </div>
            <button class="gallery-nav gallery-prev" type="button" data-gallery-prev aria-label="Önceki görsel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
            <button class="gallery-nav gallery-next" type="button" data-gallery-next aria-label="Sonraki görsel"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
        </div>
        <div class="gallery-viewer-footer"><h2>${escapeHtml(g.title || '')}</h2><span>${currentGalleryIndex + 1} / ${list.length}</span></div>
    </div>`;
        const currentImage = $('modalBody').querySelector('[data-gallery-current]');
        if (currentImage) {
            currentImage.addEventListener('load', () => fitGalleryStageToImage(currentImage), { once: true });
            if (currentImage.complete) fitGalleryStageToImage(currentImage);
        }
        setModalOpen(true);
    }

    function moveGalleryModal(step) {
        const list = state.gallery.length ? state.gallery : DEFAULT_DATA.gallery;
        if (!list.length) return;
        openGalleryModal(currentGalleryIndex + step);
    }

    function bindSwipeNavigation(element, handlers, ignoreSelector) {
        if (!element || element.dataset.swipeBound === '1') return;
        element.dataset.swipeBound = '1';
        let startX = 0;
        let startY = 0;
        let pointerId = null;
        let dragged = false;
        let suppressClick = false;

        element.addEventListener('pointerdown', event => {
            if (ignoreSelector && event.target.closest(ignoreSelector)) return;
            pointerId = event.pointerId;
            startX = event.clientX;
            startY = event.clientY;
            dragged = false;
            if (element.setPointerCapture) element.setPointerCapture(pointerId);
        });
        element.addEventListener('pointermove', event => {
            if (pointerId !== event.pointerId) return;
            const deltaX = event.clientX - startX;
            const deltaY = event.clientY - startY;
            if (!dragged && Math.abs(deltaX) > 7 && Math.abs(deltaX) > Math.abs(deltaY)) {
                dragged = true;
                element.classList.add('is-dragging');
            }
            if (dragged && handlers.onMove) handlers.onMove(deltaX);
        });
        element.addEventListener('pointerup', event => {
            if (pointerId !== event.pointerId) return;
            const deltaX = event.clientX - startX;
            const deltaY = event.clientY - startY;
            element.classList.remove('is-dragging');
            pointerId = null;
            const step = Math.abs(deltaX) >= 45 && Math.abs(deltaX) > Math.abs(deltaY) ? (deltaX < 0 ? 1 : -1) : 0;
            if (dragged) {
                suppressClick = true;
                setTimeout(() => { suppressClick = false; }, 80);
            }
            if (handlers.onEnd) handlers.onEnd(step, deltaX);
            dragged = false;
        });
        element.addEventListener('pointercancel', () => {
            element.classList.remove('is-dragging');
            pointerId = null;
            dragged = false;
            if (handlers.onEnd) handlers.onEnd(0, 0);
        });
        element.addEventListener('click', event => {
            if (!suppressClick) return;
            event.preventDefault();
            event.stopImmediatePropagation();
        });
    }

    function bindPublicSwipeInteractions() {
        const hero = document.querySelector('.hero');
        const heroBg = document.querySelector('.hero-bg');
        bindSwipeNavigation(hero, {
            onMove(deltaX) {
                if (!heroBg || getHeroBanners().length < 2) return;
                heroBg.classList.add('is-dragging');
                heroBg.style.setProperty('--hero-drag-x', `${deltaX}px`);
            },
            onEnd(step) {
                if (!heroBg || getHeroBanners().length < 2) return;
                heroBg.classList.remove('is-dragging');
                if (!step) {
                    heroBg.classList.remove('is-animating');
                    heroBg.style.setProperty('--hero-drag-x', '0px');
                    return;
                }
                heroBg.classList.add('is-animating');
                const target = step > 0 ? -hero.clientWidth : hero.clientWidth;
                heroBg.style.setProperty('--hero-drag-x', `${target}px`);
                setTimeout(() => {
                    heroBg.classList.add('no-transition');
                    showHeroBanner(heroSlideIndex + step);
                    heroBg.style.setProperty('--hero-drag-x', '0px');
                    requestAnimationFrame(() => requestAnimationFrame(() => {
                        heroBg.classList.remove('no-transition');
                        heroBg.classList.remove('is-animating');
                    }));
                }, 320);
                restartHeroTimer();
            }
        }, 'a,button,input,select,textarea');

        const modalBody = $('modalBody');
        bindSwipeNavigation(modalBody, {
            onMove(deltaX) {
                const viewer = modalBody.querySelector('.gallery-viewer');
                if (viewer) viewer.style.setProperty('--gallery-drag-x', `${deltaX}px`);
            },
            onEnd(step) {
                const viewer = modalBody.querySelector('.gallery-viewer');
                if (!viewer) return;
                if (!step) {
                    viewer.style.setProperty('--gallery-drag-x', '0px');
                    return;
                }
                const target = step > 0 ? -viewer.clientWidth : viewer.clientWidth;
                viewer.style.setProperty('--gallery-drag-x', `${target}px`);
                setTimeout(() => moveGalleryModal(step), 280);
            }
        }, 'button,a,input,select,textarea,summary');
    }

    function openTourModal(id) {
        const t = state.tours.find(x => x.id === id);
        if (!t) return;
        const program = String(t.program || 'Program detayı yakında eklenecek.');
        const programPreview = program.length > 145 ? program.slice(0, 145).trim() + '…' : program;
        const coverImage = t.image || 'assets/hotel.svg';
        setModalMode('tour-detail');
        $('modalBody').innerHTML = `<div class="modal-content">
        <div class="tour-modal-cover"><img src="${escapeHtml(coverImage)}" alt="${escapeHtml(t.title)}" onerror="this.src='assets/hotel.svg'"></div>
        <div>
            <span class="section-kicker">${escapeHtml(t.tag || '')}</span>
            <h2>${escapeHtml(t.title)}</h2>
            ${t.departureDate ? `<p><b>Kalkış Tarihi:</b> ${escapeHtml(formatDateTR(t.departureDate))}</p>` : ''}
            <p><b>Süre:</b> ${escapeHtml(t.nights || '-')}</p>
            <p><b>Otel:</b><br>${escapeHtml(t.hotels || '-').replace(/\n/g, '<br>')}</p>
            <p><b>Ulaşım:</b> ${escapeHtml(t.airline || '-')}</p>
            <a href="${escapeHtml(tourWhatsappHref(t))}" target="_blank" class="btn btn-gold tour-whatsapp-cta">WhatsApp'tan Bilgi Al</a>
            ${priceTableHtml(t)}
            ${hotelGalleryHtml(t)}
            <section class="program-preview">
                <h3>Program Örneği</h3>
                <p>${escapeHtml(programPreview).replace(/\n/g, ' ')}</p>
                <details>
                    <summary>Tüm programı göster</summary>
                    <pre>${escapeHtml(program)}</pre>
                </details>
            </section>
        </div>
    </div>`;
        setModalOpen(true);
    }

    function initScrollReveals() {
        const items = document.querySelectorAll('.reveal,.travel-tool,.trust-panel article,.why-features article,.contact-card');
        if (!('IntersectionObserver' in window)) {
            items.forEach(item => item.classList.add('in-view'));
            return;
        }
        if (!revealObserver) {
            revealObserver = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    if (!entry.isIntersecting) return;
                    entry.target.classList.add('in-view');
                    revealObserver.unobserve(entry.target);
                });
            }, { threshold: 0.12, rootMargin: '0px 0px -7% 0px' });
        }
        items.forEach((item, index) => {
            if (item.dataset.revealBound === '1') return;
            item.dataset.revealBound = '1';
            item.classList.add('scroll-reveal');
            item.style.setProperty('--reveal-delay', `${Math.min(index % 4, 3) * 70}ms`);
            revealObserver.observe(item);
        });
    }

    function initMobileNavigation() {
        const toggle = $('menuToggle');
        const sourceLinks = $('navLinks');
        const sourceActions = document.querySelector('.site-header .nav-actions');
        if (!toggle || !sourceLinks || !sourceActions) return;

        let overlay = $('mobileNavOverlay');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'mobileNavOverlay';
            overlay.className = 'mobile-nav-overlay';
            overlay.setAttribute('aria-hidden', 'true');
            document.body.appendChild(overlay);
        }

        overlay.innerHTML = `<div class="mobile-nav-shell"><nav class="mobile-nav-links">${sourceLinks.innerHTML}</nav><div class="mobile-nav-actions">${sourceActions.innerHTML}</div></div>`;
        overlay.querySelectorAll('.mobile-nav-links a').forEach((link, index) => link.style.setProperty('--menu-index', index));
        overlay.querySelectorAll('.mobile-nav-actions a').forEach((link, index) => link.style.setProperty('--menu-index', index + 8));

        const closeMenu = () => {
            overlay.classList.remove('open');
            overlay.setAttribute('aria-hidden', 'true');
            toggle.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.setAttribute('aria-label', 'Menüyü aç');
            document.body.classList.remove('mobile-menu-open');
        };
        const openMenu = () => {
            overlay.classList.add('open');
            overlay.setAttribute('aria-hidden', 'false');
            toggle.classList.add('open');
            toggle.setAttribute('aria-expanded', 'true');
            toggle.setAttribute('aria-label', 'Menüyü kapat');
            document.body.classList.add('mobile-menu-open');
        };

        toggle.innerHTML = `<svg class="menu-icon menu-icon-bars" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7.5h14M5 12h14M5 16.5h14"/></svg><svg class="menu-icon menu-icon-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>`;
        if (toggle.dataset.mobileMenuBound !== '1') {
            toggle.dataset.mobileMenuBound = '1';
            toggle.setAttribute('aria-expanded', 'false');
            toggle.addEventListener('click', () => overlay.classList.contains('open') ? closeMenu() : openMenu());
            document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
        }
        overlay.onclick = event => { if (event.target.closest('a')) closeMenu(); };
        applySettings();
    }

    function renderPublic() {
        applySettings();
        renderTourGroup('umre', 'umreTours');
        renderTourGroup('hac', 'hacTours', 2);
        renderTourGroup('yurtici', 'yurticiTours', 4);
        renderReviews();
        renderGallery();
        renderStaff();
        renderBlogs();
        renderTravelHub();
        bindPublicSwipeInteractions();
        initMobileNavigation();
        requestAnimationFrame(initScrollReveals);
        // Hash navigation must run after asynchronous tour rendering changes page height.
        if (location.hash && !document.body.dataset.initialAnchorAligned) {
            document.body.dataset.initialAnchorAligned = '1';
            requestAnimationFrame(() => document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView({behavior:'instant', block:'start'}));
        }

        if (document.body.dataset.publicEventsBound !== '1') {
        document.body.dataset.publicEventsBound = '1';
        document.addEventListener('click', (e) => {
            const anchor = e.target.closest('a[href]');
            if (anchor && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.button === 0) {
                const url = new URL(anchor.href, location.href);
                const homePaths = ['/', '/tr', '/tr/', '/index.html'];
                const samePage = url.pathname === location.pathname || (homePaths.includes(url.pathname) && homePaths.includes(location.pathname));
                const target = url.hash && document.getElementById(decodeURIComponent(url.hash.slice(1)));
                if (url.origin === location.origin && samePage && target) {
                    e.preventDefault();
                    history.pushState(null, '', location.pathname + location.search + url.hash);
                    requestAnimationFrame(() => target.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block:'start'}));
                }
            }
            const tourBtn = e.target.closest('[data-tour]');
            if (tourBtn) openTourModal(tourBtn.dataset.tour);
            const galleryBtn = e.target.closest('[data-gallery-index]');
            if (galleryBtn) openGalleryModal(galleryBtn.dataset.galleryIndex);
            const galleryPrev = e.target.closest('[data-gallery-prev]');
            if (galleryPrev) moveGalleryModal(-1);
            const galleryNext = e.target.closest('[data-gallery-next]');
            if (galleryNext) moveGalleryModal(1);
            const blogBtn = e.target.closest('[data-blog]');
            if (blogBtn) openBlogModal(blogBtn.dataset.blog);
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const galleryBtn = e.target.closest && e.target.closest('[data-gallery-index]');
                if (galleryBtn) openGalleryModal(galleryBtn.dataset.galleryIndex);
                const blogBtn = e.target.closest && e.target.closest('[data-blog]');
                if (blogBtn) openBlogModal(blogBtn.dataset.blog);
            }
            const galleryIsOpen = $('tourModal')?.querySelector('.modal-card')?.classList.contains('gallery-modal-card');
            if (e.key === 'ArrowLeft' && galleryIsOpen) moveGalleryModal(-1);
            if (e.key === 'ArrowRight' && galleryIsOpen) moveGalleryModal(1);
            if (e.key === 'Escape') {
                setModalOpen(false);
            }
        });

        const close = $('modalClose');
        if (close) close.onclick = () => setModalOpen(false);
        const modal = $('tourModal');
        if (modal) modal.addEventListener('click', e => { if (e.target === modal) setModalOpen(false); });
        }
    }

    function renderTravelHub() {
        const flightInput = $('publicFlightDate');
        const passportInput = $('publicPassportEnd');
        const result = $('publicPassportResult');
        const upcoming = (state.tours || []).filter(t => parseLocalDate(t.departureDate) && parseLocalDate(t.departureDate) >= new Date()).sort((a, b) => parseLocalDate(a.departureDate) - parseLocalDate(b.departureDate))[0];
        if (flightInput && upcoming?.departureDate) flightInput.value = upcoming.departureDate;
        if ($('nextTourSummary')) {
            $('nextTourSummary').innerHTML = upcoming ? `<span>${escapeHtml(upcoming.tag || 'Yaklaşan tur')}</span><h4>${escapeHtml(upcoming.title)}</h4><p>${escapeHtml(formatDateTR(upcoming.departureDate))}</p><small>${escapeHtml(upcoming.nights || '')} • ${escapeHtml(firstLine(upcoming.hotels || upcoming.airline || ''))}</small>` : '<span>Yeni programlarımız için bize ulaşın.</span>';
        }
        if ($('checkPassportBtn')) $('checkPassportBtn').onclick = () => {
            if (!flightInput.value || !passportInput.value) {
                result.className = 'passport-result missing';
                result.textContent = 'Lütfen iki tarihi de seçin.';
                return;
            }
            const threshold = addCalendarMonths(parseLocalDate(flightInput.value), 6);
            if (isPassportExpiring(passportInput.value, flightInput.value)) {
                result.className = 'passport-result danger';
                result.innerHTML = `<b>Pasaport süresi yetersiz.</b> En az ${escapeHtml(formatDateTR(threshold.toISOString().slice(0, 10)))} tarihine kadar geçerli olmalı.`;
            } else {
                result.className = 'passport-result ok';
                result.innerHTML = '<b>Pasaport süresi uygun.</b> 6 ay geçerlilik kuralını karşılıyor.';
            }
        };
        const checks = Array.from(document.querySelectorAll('#travelChecklist input'));
        const updateChecklist = () => {
            const done = checks.filter(x => x.checked).length;
            if ($('checklistCount')) $('checklistCount').textContent = `${done} / ${checks.length} hazır`;
            if ($('checklistBar')) $('checklistBar').style.width = `${checks.length ? done / checks.length * 100 : 0}%`;
        };
        checks.forEach(c => c.addEventListener('change', updateChecklist));
        updateChecklist();
    }

    async function switchCompanyAccount(companyId) {
        const nextCompanyId = normalizeCompanyId(companyId);
        if (workspaceUI && !workspaceUI.canLeave()) { if ($('companySwitcher')) $('companySwitcher').value = currentCompanyId; return false; }
        if (IS_APP_MODE && adminLoggedIn && !canAccessCompany(nextCompanyId)) {
            if ($('companySwitcher')) $('companySwitcher').value = currentCompanyId;
            toast('Bu firma hesabı için yetkin yok.');
            return false;
        }
        if (nextCompanyId === currentCompanyId) {
            updateCompanyBranding();
            return true;
        }
        window.TurizmWorkspaceLists?.reset();
        busWorkspace?.reset();
        selectedWorkspaceTourId = '';
        currentCompanyId = nextCompanyId;
        whatsappIntegrationStatus = null;
        localStorage.setItem('turizmLastCompany', currentCompanyId);
        const url = new URL(location.href);
        url.searchParams.set('company', currentCompanyId);
        history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
        getUploadConfig.cache = null;
        accountingSearchQuery = '';
        selectedCostTourId = '';
        updateCompanyBranding();

        if (!adminLoggedIn) {
            state = await loadData();
            renderAdmin();
            return true;
        }

        const loaded = await loadAuthenticatedAdminData();
        if (!loaded) {
            adminLoggedIn = false;
            renderAdmin();
            showAppError(`${currentCompany().name} hesabı açılamadı. Lütfen şifreni tekrar gir.`);
            return false;
        }
        try { resetTourForm(); } catch (e) { }
        try { clearPassengerForm(); } catch (e) { }
        renderAdmin();
        if (workspaceUI?.isModern()) workspaceUI.navigate('', 'home', true); else switchTab('dashboard');
        toast(`${currentCompany().name} hesabına geçildi.`);
        return true;
    }

    function renderAdmin() {
        updateCompanyBranding();
        const isLogged = adminLoggedIn === true;
        const login = $('loginScreen');
        const shell = $('adminShell');

        if (login) { login.hidden = isLogged; login.style.display = isLogged ? 'none' : 'grid'; }
        if (shell) { shell.hidden = !isLogged; shell.style.display = isLogged ? 'grid' : 'none'; shell.setAttribute('aria-hidden', String(!isLogged)); }
        if (!isLogged) { workspaceUI?.refresh(); return; }

        fillSettingsForm();
        if (hasPermission('viewDashboard')) renderDashboard();
        if (hasPermission('viewTours')) renderTourAdmin();
        renderReviewAdmin();
        renderGalleryAdmin();
        renderStaffAdmin();
        renderBlogAdmin();
        if (hasPermission('viewPassengers')) { renderPassengerTourSelect(); renderPassengerAdmin(); }
        if (hasPermission('viewAccounting')) renderAccounting();
        if (IS_APP_MODE && hasPermission('viewCosts')) renderCostAccounting();
        if (IS_APP_MODE && isAppOwner()) renderDesktopUsers();
        ensurePassengerRows();
        if (IS_APP_MODE) loadWhatsAppIntegrationStatus();
        workspaceUI?.refresh();
        if ($('tab-buses')?.classList.contains('active')) renderBusWorkspace();
        if ($('tab-nusuk')?.classList.contains('active')) renderNusuk();
        if ($('tab-passports')?.classList.contains('active')) renderPassportOverview();
    }

    function renderDashboard() {
        const counts={current:0,past:0,draft:0};
        state.tours.forEach(t=>counts[window.TurizmWorkspaceCollections.tourLifecycle(t)]++);
        $('statTours').textContent = IS_APP_MODE ? counts.current : state.tours.length;
        if($('statTourLabel'))$('statTourLabel').textContent=IS_APP_MODE?'Güncel tur':'Toplam tur';
        if($('statTourSummary'))$('statTourSummary').textContent=IS_APP_MODE?`${counts.past} geçmiş · ${counts.draft} taslak · ${state.tours.length} toplam`:'';
        $('statReviews').textContent = state.reviews.length;
        $('statGallery').textContent = state.gallery.length;
        $('statLists').textContent = state.passengerLists.length;
        if ($('statStaff')) $('statStaff').textContent = (state.staff || []).length;
        if ($('statBlogs')) $('statBlogs').textContent = (state.blogs || []).length;
        if (adminLoggedIn) queueMicrotask(() => workspaceUI?.refresh());
    }

    function switchTab(tab, workspaceInternal = false) {
        if (!workspaceInternal && workspaceUI && !workspaceUI.canLeave()) return false;
        if (IS_APP_MODE && tab === 'users' && !isAppOwner()) { toast('Kullanıcı yönetimi yalnızca baş yöneticiye açıktır.'); return; }
        const requiredPermission = APP_TAB_PERMISSIONS[tab];
        if (IS_APP_MODE && requiredPermission && !requirePermission(requiredPermission)) return;
        if (!workspaceInternal) workspaceUI?.panelChanged(tab);
        document.querySelectorAll('.admin-tab').forEach(b => b.classList.toggle('active', b.dataset.tab === tab));
        document.querySelectorAll('.admin-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + tab));
        if (tab === 'accounting') {
            renderAccounting(accountingSearchQuery);
        }
        if (tab === 'costs' && IS_APP_MODE) renderCostAccounting();
        if (tab === 'buses') renderBusWorkspace();
        if (tab === 'passports') renderPassportOverview();
        if (tab === 'nusuk') renderNusuk();
        if (tab === 'users' && isAppOwner()) loadDesktopUsers();
        if (tab === 'passengers') renderPassengerAdmin();
        return true;
    }

    function resetDesktopUserForm() {
        if (!$('desktopUserForm')) return;
        $('desktopUserForm').reset();
        $('desktopUserId').value = '';
        $('desktopUserActive').checked = true;
        window.TurizmUserDirectory?.openEditor(false);
        document.querySelectorAll('[data-app-permission]').forEach(input => { input.checked = !OPT_IN_APP_PERMISSIONS.includes(input.dataset.appPermission); });
    }

    function permissionSelectionFromForm() {
        const permissions = {};
        document.querySelectorAll('[data-app-permission]').forEach(input => { permissions[input.dataset.appPermission] = input.checked; });
        Object.entries(APP_ACTION_VIEW_PERMISSIONS).forEach(([action, view]) => { if (permissions[action]) permissions[view] = true; });
        return normalizeAppPermissions(permissions);
    }

    function permissionBadges(user) {
        const permissions = normalizeAppPermissions(user?.permissions);
        const labels = APP_PERMISSION_DEFINITIONS.filter(([key]) => permissions[key]).map(([, label]) => label);
        return labels.length ? labels.map(label => `<span>${escapeHtml(label)}</span>`).join('') : '<em>Yetki verilmemiş</em>';
    }

    function renderDesktopUsers() {
        const target = $('desktopUserList');
        if (!target || !isAppOwner()) return;
        const ownerBadge=document.querySelector('.owner-account-card>span');if(ownerBadge)ownerBadge.textContent=Object.values(COMPANY_CONFIG).map(c=>c.shortName).join(' + ');
        target.innerHTML = desktopUsers.length ? desktopUsers.map(user => `
            <article class="desktop-user-card ${user.active === false ? 'inactive' : ''}" data-desktop-user-id="${escapeHtml(user.id)}">
                <div><b>${escapeHtml(user.displayName)}</b><small>@${escapeHtml(user.username)} • ${user.active === false ? 'Pasif' : 'Aktif'}</small></div>
                <div class="user-company-badges">${(user.companies || []).map(company => `<span class="${escapeHtml(company)}">${escapeHtml(COMPANY_CONFIG[company]?.shortName || company)}</span>`).join('')}</div>
                <details class="user-permission-details"><summary>${APP_PERMISSION_DEFINITIONS.filter(([key])=>normalizeAppPermissions(user.permissions)[key]).length} yetki · ayrıntıları göster</summary><div class="user-permission-badges">${permissionBadges(user)}</div></details>
                <div class="admin-item-actions"><button class="icon-btn" type="button" data-edit-desktop-user="${escapeHtml(user.id)}">Düzenle</button><button class="icon-btn danger" type="button" data-delete-desktop-user="${escapeHtml(user.id)}">Sil</button></div>
            </article>`).join('') : '<div class="empty small">Henüz çalışan kullanıcısı oluşturulmadı.</div>';
        window.TurizmUserDirectory?.refresh();
    }

    async function loadDesktopUsers() {
        if (!IS_APP_MODE || !isAppOwner()) return;
        try {
            const result = await desktopApi('users');
            desktopUsers = Array.isArray(result.users) ? result.users : [];
            renderDesktopUsers();
        } catch (error) {
            toast(error.message || 'Kullanıcılar alınamadı.');
        }
    }

    function editDesktopUser(id) {
        const user = desktopUsers.find(item => item.id === id);
        if (!user) return;
        $('desktopUserId').value = user.id;
        $('desktopUserDisplayName').value = user.displayName || '';
        $('desktopUsername').value = user.username || '';
        $('desktopUserPassword').value = '';
        document.querySelectorAll('.company-permission-fieldset input').forEach(el=>el.checked=(user.companies||[]).includes(el.value));
        $('desktopUserActive').checked = user.active !== false;
        const permissions = normalizeAppPermissions(user.permissions);
        document.querySelectorAll('[data-app-permission]').forEach(input => { input.checked = permissions[input.dataset.appPermission] === true; });
        window.TurizmUserDirectory?.openEditor(true);
        $('desktopUserDisplayName').focus();
    }

    async function saveDesktopUser(event) {
        event.preventDefault();
        if (!isAppOwner()) return;
        const companies = [];
        document.querySelectorAll('.company-permission-fieldset input:checked').forEach(el=>companies.push(el.value));
        const permissions = permissionSelectionFromForm();
        if (!['viewDashboard', 'viewTours', 'viewPassengers', 'viewAccounting', 'viewCosts'].some(key => permissions[key])) {
            toast('Çalışan için en az bir bölüm görme yetkisi seç.');
            return;
        }
        const user = {
            id: $('desktopUserId').value,
            displayName: $('desktopUserDisplayName').value.trim(),
            username: $('desktopUsername').value.trim(),
            password: $('desktopUserPassword').value,
            companies,
            permissions,
            active: $('desktopUserActive').checked
        };
        try {
            await desktopApi('save-user', { method: 'POST', body: { user } });
            resetDesktopUserForm();
            await loadDesktopUsers();
            toast('Çalışan kullanıcısı kaydedildi.');
        } catch (error) {
            toast(error.message || 'Kullanıcı kaydedilemedi.');
        }
    }

    async function previewFile(input, cb) {
        const file = input.files && input.files[0];
        if (!file) return;
        const maxMb = 50;
        if (file.size > maxMb * 1024 * 1024) { toast('Görsel çok büyük. En fazla ' + maxMb + ' MB yükleyebilirsin.'); input.value = ''; return; }
        try {
            toast('Görsel yükleniyor...');
            const folder = input.id || 'uploads';
            const uploaded = await uploadImageToSupabase(file, folder);
            const src = uploaded || await fileToDataUrl(file);
            cb(src);
            toast(uploaded ? 'Görsel buluta yüklendi.' : 'Görsel yerel olarak hazırlandı.');
        } catch (e) {
            try { cb(await fileToDataUrl(file)); toast('Bulut yükleme olmadı, görsel yerel olarak eklendi.'); } catch (err) { toast('Görsel okunamadı.'); }
        }
    }

    async function previewFiles(input, cb) {
        const files = Array.from(input.files || []);
        if (!files.length) return;
        const maxMb = 50;
        const tooBig = files.find(file => file.size > maxMb * 1024 * 1024);
        if (tooBig) { toast('Görsellerden biri çok büyük. Her görsel en fazla ' + maxMb + ' MB olabilir.'); input.value = ''; return; }

        const results = [];
        toast('Görseller yükleniyor...');
        for (const file of files) {
            try {
                const folder = input.id || 'uploads';
                const uploaded = await uploadImageToSupabase(file, folder);
                results.push(uploaded || await fileToDataUrl(file));
            } catch (e) {
                try { results.push(await fileToDataUrl(file)); } catch (err) { }
            }
        }
        cb(results.filter(Boolean));
        toast('Görseller hazır.');
    }

    function uniqueList(list) {
        const seen = new Set();
        return (list || []).map(x => String(x || '').trim()).filter(Boolean).filter(x => {
            if (seen.has(x)) return false; seen.add(x); return true;
        });
    }

    function normalizeImageArray(value) {
        if (Array.isArray(value)) return uniqueList(value);
        if (typeof value === 'string' && value.trim()) return [value.trim()];
        return [];
    }

    function getHotelImageArrays(t) {
        const h = (t && t.hotelImages) || {};
        return {
            mekke: uniqueList([
                ...normalizeImageArray(h.mekke),
                ...normalizeImageArray(t && t.mekkeHotelImages),
                ...normalizeImageArray(t && t.hotelMekkeImages),
                ...normalizeImageArray(t && t.mekkeImages),
                ...normalizeImageArray(t && t.hotelMekkeImage)
            ]),
            medine: uniqueList([
                ...normalizeImageArray(h.medine),
                ...normalizeImageArray(t && t.medineHotelImages),
                ...normalizeImageArray(t && t.hotelMedineImages),
                ...normalizeImageArray(t && t.medineImages),
                ...normalizeImageArray(t && t.hotelMedineImage)
            ])
        };
    }

    function getTourGroupImages(t) {
        return uniqueList([
            ...normalizeImageArray(t && t.groupImages),
            ...normalizeImageArray(t && t.groupImage),
            ...normalizeImageArray(t && t.passengerImages)
        ]);
    }

    function linesToList(value) {
        return uniqueList(String(value || '').split(/\n+/));
    }

    function renderMultiPreview(id, images) {
        const el = $(id);
        if (!el) return;
        const list = uniqueList(images);
        el.innerHTML = list.length ? list.map((src, i) => `<figure><img src="${escapeHtml(src)}" alt="Program görseli ${i + 1}" loading="lazy" decoding="async" onerror="this.closest('figure').style.display='none'"><figcaption>${i + 1}</figcaption></figure>`).join('') : '<span>Henüz görsel yok</span>';
    }

    function hotelGalleryHtml(t) {
        const h = getHotelImageArrays(t);
        const blocks = [];
        h.mekke.forEach((src, i) => blocks.push({ src, title: h.mekke.length > 1 ? `Mekke Oteli ${i + 1}` : 'Mekke Oteli' }));
        h.medine.forEach((src, i) => blocks.push({ src, title: h.medine.length > 1 ? `Medine Oteli ${i + 1}` : 'Medine Oteli' }));
        const groupImages = getTourGroupImages(t);
        groupImages.forEach((src, i) => blocks.push({ src, title: groupImages.length > 1 ? `Kafile Görseli ${i + 1}` : 'Kafile Görseli' }));
        if (!blocks.length) return '';
        return `<div class="hotel-modal-gallery"><h3>Otel ve Kafile Görselleri</h3><div>${blocks.map(b => `<figure><img src="${escapeHtml(b.src)}" alt="${escapeHtml(b.title)}" loading="lazy" decoding="async" onerror="this.closest('figure').style.display='none'"><figcaption>${escapeHtml(b.title)}</figcaption></figure>`).join('')}</div></div>`;
    }

    function resetTourForm() {
        delete $('tourForm')._saveBase;
        $('tourForm').reset();
        $('tourId').value = '';
        tempTourImage = '';
        tempTourDetailBannerImage = '';
        tempHotelMekkeImages = [];
        tempHotelMedineImages = [];
        tempTourGroupImages = [];
        if ($('tourSlug')) {
            $('tourSlug').value = '';
            delete $('tourSlug').dataset.manual;
        }
        if ($('tourStatus')) $('tourStatus').value = 'active';
        if ($('tourCurrency')) $('tourCurrency').value = 'USD';
        if ($('tourDepartureCities')) $('tourDepartureCities').value = 'İstanbul';
        if ($('tourCapacityStatus')) $('tourCapacityStatus').value = 'available';
        const coverPreview = $('tourPreview');
        if (coverPreview) coverPreview.removeAttribute('src');
        const detailBannerPreview = $('tourDetailBannerPreview');
        if (detailBannerPreview) detailBannerPreview.removeAttribute('src');
        renderMultiPreview('tourHotelMekkePreview', []);
        renderMultiPreview('tourHotelMedinePreview', []);
        renderMultiPreview('tourGroupPreview', []);
        workspaceUI?.checkpoint('tab-tours');
    }

    function renderTourAdmin() {
        const list = $('tourAdminList');
        if (!list) return;
        const statusLabels = { active: 'Aktif', completed: 'Sona Ermiş', draft: 'Taslak' };
        list.innerHTML = state.tours.map(t => normalizeTour(t)).map(t => `<div class="admin-item">
        <div><h3>${escapeHtml(t.title)} <small>(${escapeHtml(t.type === 'umre' ? 'Umre' : t.type === 'hac' ? 'Hac' : 'Yurt İçi')} · ${escapeHtml(statusLabels[t.status] || t.status)})</small></h3><p>${t.departureDate ? 'Kalkış: ' + escapeHtml(formatDateTR(t.departureDate)) + '\n' : ''}${escapeHtml(durationLabel(t))}\n${escapeHtml(departureCityLabel(t))}\n/${escapeHtml(t.slug)}\n${escapeHtml(capacityLabel(t))}\n${escapeHtml(String(t.cardText || '').trim() || pricePreview(t))}</p></div>
        ${hasPermission('manageTours') ? `<div class="admin-item-actions"><button class="icon-btn" data-edit-tour="${escapeHtml(t.id)}">Düzenle</button>${t.status === 'completed' && !IS_APP_MODE ? '' : `<button class="icon-btn danger" data-delete-tour="${escapeHtml(t.id)}">${IS_APP_MODE ? 'Turu Sil' : t.status === 'draft' ? 'Taslağı Sil' : 'Sona Erdir'}</button>`}</div>` : ''}
    </div>`).join('');
        window.TurizmWorkspaceLists?.enhance(list, state.tours.map((t,i) => ({...t,node:list.children[i]})), {tours:true,label:'Kayıtlı turları ara',key:'tourDirectory'});
    }

    function editTour(id) {
        if (workspaceUI && !workspaceUI.canLeave()) return;
        if (!requirePermission('manageTours')) return;
        const found = state.tours.find(x => x.id === id);
        if (!found) return;
        const t = normalizeTour(found);
        switchTab('tours');
        $('tourId').value = t.id; $('tourType').value = t.type; $('tourTitle').value = t.title || ''; $('tourTag').value = t.tag || '';
        $('tourSlug').value = t.slug || defaultTourSlug(t); $('tourSlug').dataset.manual = '1';
        $('tourStatus').value = t.status || 'active';
        $('tourDepartureCities').value = normalizeDepartureCities(t.departureCities).map(departureCityName).join(', ');
        delete $('tourForm')._saveBase;
        $('tourCapacityStatus').value = t.capacityStatus || 'available';
        $('tourCapacity').value = t.capacity || '';
        $('tourDurationDays').value = t.durationDays;
        $('tourDurationNights').value = t.durationNights;
        $('tourImage').value = (t.image && !t.image.startsWith('data:')) ? t.image : '';
        tempTourImage = t.image || '';
        $('tourDetailBannerImage').value = (t.detailBannerImage && !t.detailBannerImage.startsWith('data:')) ? t.detailBannerImage : '';
        $('tourDetailBannerKicker').value = t.detailBannerKicker || '';
        $('tourDetailBannerTitle').value = t.detailBannerTitle || '';
        $('tourDetailBannerSubtitle').value = t.detailBannerSubtitle || '';
        $('tourDetailBannerPosition').value = t.detailBannerPosition || 'center';
        tempTourDetailBannerImage = t.detailBannerImage || '';
        const hotelImages = getHotelImageArrays(t);
        tempHotelMekkeImages = hotelImages.mekke.slice(); tempHotelMedineImages = hotelImages.medine.slice();
        const groupImages = getTourGroupImages(t);
        tempTourGroupImages = groupImages.slice();
        $('tourHotelMekkeImage').value = hotelImages.mekke.filter(src => !src.startsWith('data:')).join('\n');
        $('tourHotelMedineImage').value = hotelImages.medine.filter(src => !src.startsWith('data:')).join('\n');
        $('tourGroupImage').value = groupImages.filter(src => !src.startsWith('data:')).join('\n');
        $('tourDepartureDate').value = t.departureDate || '';
        if ($('tourCurrency')) $('tourCurrency').value = window.TurizmPassengerRegistration.tourCurrency(t, state.passengerLists);
        if ($('tourCardText')) $('tourCardText').value = t.cardText || '';
        const roomPrices = getRoomPrices(t);
        $('tourPrice1').value = roomPrices['1']; $('tourPrice2').value = roomPrices['2']; $('tourPrice3').value = roomPrices['3']; $('tourPrice4').value = roomPrices['4']; $('tourPrice5plus').value = roomPrices['5+'];
        $('tourNights').value = t.nights || ''; $('tourHotels').value = t.hotels || ''; $('tourAirline').value = t.airline || ''; $('tourPrice').value = t.price || ''; $('tourProgram').value = t.program || '';
        $('tourMekkeHotelName').value = t.mekkeHotelName || '';
        $('tourMekkeDistanceService').value = t.mekkeDistanceService || '';
        $('tourMedineHotelName').value = t.medineHotelName || '';
        $('tourMedineDistanceService').value = t.medineDistanceService || '';
        $('tourFlightDetails').value = t.flightDetails || '';
        $('tourIncludedServices').value = textBlock(t.includedServices);
        $('tourExcludedServices').value = textBlock(t.excludedServices);
        $('tourVisitProgram').value = textBlock(t.visitProgram);
        $('tourSeoTitle').value = t.seoTitle || '';
        $('tourSeoDescription').value = t.seoDescription || '';
        if (!t.seoTitle || !t.seoDescription) fillTourSeo(false);
        $('tourPreview').src = t.image || '';
        $('tourDetailBannerPreview').src = t.detailBannerImage || t.image || '';
        renderMultiPreview('tourHotelMekkePreview', hotelImages.mekke);
        renderMultiPreview('tourHotelMedinePreview', hotelImages.medine);
        renderMultiPreview('tourGroupPreview', groupImages);
        workspaceUI?.checkpoint('tab-tours');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function saveTour(e) {
        e.preventDefault();
        if(saveTour.pending)return;
        if (!requirePermission('manageTours')) return;
        if(!$('tourTitle').value.trim()){toast('Tur başlığını yazın.');return;}
        saveTour.pending=true;
        const form=$('tourForm'),controls=new Map();
        form.querySelectorAll('input,textarea,select,button').forEach(field=>{controls.set(field,field.disabled);field.disabled=true;});
        const button=form.querySelector('[type="submit"]'),label=button.textContent;
        button.textContent='Kaydediliyor…';form.setAttribute('aria-busy','true');
        try{
        const id = $('tourId').value || uid('t');
        form._saveBase ||= clone(state);
        $('tourId').value=id;
        const existing = state.tours.find(x => x.id === id) || {};
        const image = tempTourImage || $('tourImage').value.trim() || ($('tourType').value === 'yurtici' ? 'assets/yurtici.svg' : 'assets/hotel.svg');
        const detailBannerImage = tempTourDetailBannerImage || $('tourDetailBannerImage').value.trim();
        const hotelImages = { mekke: uniqueList([...tempHotelMekkeImages, ...linesToList($('tourHotelMekkeImage')?.value)]), medine: uniqueList([...tempHotelMedineImages, ...linesToList($('tourHotelMedineImage')?.value)]) };
        const groupImages = uniqueList([...tempTourGroupImages, ...linesToList($('tourGroupImage')?.value)]);
        const roomPrices = cleanRoomPrices({ '1': $('tourPrice1').value, '2': $('tourPrice2').value, '3': $('tourPrice3').value, '4': $('tourPrice4').value, '5+': $('tourPrice5plus').value });

        const priceCurrency = $('tourCurrency')?.value || window.TurizmPassengerRegistration.tourCurrency(existing, state.passengerLists);
        Object.keys(roomPrices).forEach(key => roomPrices[key] = window.TurizmPassengerRegistration.priceText(roomPrices[key], priceCurrency));
        const draft = { type: $('tourType').value, title: $('tourTitle').value.trim(), departureDate: $('tourDepartureDate').value };
        const slug = uniqueTourSlug($('tourSlug').value.trim() || existing.slug || defaultTourSlug(draft), id);
        const previousSlug = slugifyTR(existing.slug || '');
        const legacySlugs = uniqueList([
            ...(Array.isArray(existing.legacySlugs) ? existing.legacySlugs : []),
            ...(previousSlug && previousSlug !== slug ? [previousSlug] : [])
        ]).map(slugifyTR).filter(Boolean);
        const t = normalizeTour({
            ...existing,
            id,
            ...draft,
            slug,
            legacySlugs,
            status: $('tourStatus').value,
            departureCities: normalizeDepartureCities($('tourDepartureCities').value),
            durationDays: positiveInteger($('tourDurationDays').value),
            durationNights: positiveInteger($('tourDurationNights').value),
            capacityStatus: $('tourCapacityStatus').value,
            capacity: $('tourCapacity').value.trim(),
            tag: $('tourTag').value.trim(),
            cardText: $('tourCardText') ? $('tourCardText').value.trim() : '',
            image,
            detailBannerImage,
            detailBannerKicker: $('tourDetailBannerKicker').value.trim(),
            detailBannerTitle: $('tourDetailBannerTitle').value.trim(),
            detailBannerSubtitle: $('tourDetailBannerSubtitle').value.trim(),
            detailBannerPosition: $('tourDetailBannerPosition').value,
            hotelImages,
            groupImages,
            roomPrices,
            priceCurrency,
            nights: $('tourNights').value.trim(),
            hotels: $('tourHotels').value.trim(),
            mekkeHotelName: $('tourMekkeHotelName').value.trim(),
            mekkeDistanceService: $('tourMekkeDistanceService').value.trim(),
            medineHotelName: $('tourMedineHotelName').value.trim(),
            medineDistanceService: $('tourMedineDistanceService').value.trim(),
            airline: $('tourAirline').value.trim(),
            flightDetails: $('tourFlightDetails').value.trim(),
            price: $('tourPrice').value.trim(),
            program: $('tourProgram').value.trim(),
            includedServices: $('tourIncludedServices').value.trim(),
            excludedServices: $('tourExcludedServices').value.trim(),
            visitProgram: $('tourVisitProgram').value.trim(),
            seoTitle: $('tourSeoTitle').value.trim() || seoTextsForTour({ ...draft, departureCities: normalizeDepartureCities($('tourDepartureCities').value), durationDays: positiveInteger($('tourDurationDays').value), mekkeHotelName: $('tourMekkeHotelName').value.trim(), medineHotelName: $('tourMedineHotelName').value.trim() }).title,
            seoDescription: $('tourSeoDescription').value.trim() || seoTextsForTour({ ...draft, departureCities: normalizeDepartureCities($('tourDepartureCities').value), durationDays: positiveInteger($('tourDurationDays').value), mekkeHotelName: $('tourMekkeHotelName').value.trim(), medineHotelName: $('tourMedineHotelName').value.trim() }).description
        });

        const idx = state.tours.findIndex(x => x.id === id);
        if (idx > -1) state.tours[idx] = t; else state.tours.unshift(t);
        if (!await saveData({operationBase:form._saveBase})) return; resetTourForm(); renderTourAdmin(); renderPassengerTourSelect(); renderDashboard(); toast('Tur kaydedildi ve güncel kayıtlarla eşitlendi.');
        }finally{controls.forEach((disabled,field)=>field.disabled=disabled);button.textContent=label;form.removeAttribute('aria-busy');saveTour.pending=false;}
    }

    function resetReviewForm() { $('reviewForm').reset(); $('reviewId').value = ''; }
    function renderReviewAdmin() {
        const list = $('reviewAdminList');
        if (!list) return;
        list.innerHTML = state.reviews.map(r => `<div class="admin-item"><div><h3>${escapeHtml(r.name)} <small>${stars(r.stars)}</small></h3><p>${escapeHtml(r.text)}</p></div><div class="admin-item-actions"><button class="icon-btn" data-edit-review="${escapeHtml(r.id)}">Düzenle</button><button class="icon-btn danger" data-delete-review="${escapeHtml(r.id)}">Sil</button></div></div>`).join('');
    }
    function editReview(id) {
        const r = state.reviews.find(x => x.id === id);
        if (!r) return; switchTab('reviews');
        $('reviewId').value = r.id; $('reviewName').value = r.name; $('reviewStars').value = r.stars; $('reviewText').value = r.text;
    }
    async function saveReview(e) {
        e.preventDefault();
        const id = $('reviewId').value || uid('r');
        const r = { id, name: $('reviewName').value.trim(), stars: Number($('reviewStars').value), text: $('reviewText').value.trim() };
        const idx = state.reviews.findIndex(x => x.id === id);
        if (idx > -1) state.reviews[idx] = r; else state.reviews.unshift(r);
        if (!await saveData()) return; resetReviewForm(); renderReviewAdmin(); renderDashboard(); toast('Yorum kaydedildi.');
    }

    function renderGalleryAdmin() {
        const list = $('galleryAdminList');
        if (!list) return;
        list.innerHTML = state.gallery.map(g => `<div class="admin-item"><img src="${escapeHtml(g.image)}" onerror="this.src='assets/hero.svg'" alt=""><div><h3>${escapeHtml(g.title)}</h3><p>${escapeHtml(g.image).slice(0, 80)}</p></div><div class="admin-item-actions"><button class="icon-btn danger" data-delete-gallery="${escapeHtml(g.id)}">Sil</button></div></div>`).join('');
    }
    async function saveGallery(e) {
        e.preventDefault();
        const g = { id: uid('g'), title: $('galleryTitle').value.trim(), image: tempGalleryImage || $('galleryImage').value.trim() || 'assets/hero.svg' };
        state.gallery.unshift(g);
        if (!await saveData()) return; $('galleryForm').reset(); tempGalleryImage = ''; $('galleryPreview').removeAttribute('src'); renderGalleryAdmin(); renderDashboard(); toast('Galeri görseli eklendi.');
    }

    function resetStaffForm() { $('staffForm').reset(); $('staffId').value = ''; tempStaffImage = ''; const p = $('staffPreview'); if (p) p.removeAttribute('src'); }
    function renderStaffAdmin() {
        const list = $('staffAdminList');
        if (!list) return;
        list.innerHTML = (state.staff || []).map(s => `<div class="admin-item staff-admin-item"><img src="${escapeHtml(s.image || 'assets/icon.png')}" onerror="this.src='assets/icon.png'" alt=""><div><h3>${escapeHtml(s.name)} <small>${escapeHtml(s.role || '')}</small></h3><p>${escapeHtml(s.bio || '')}</p></div><div class="admin-item-actions"><button class="icon-btn" data-edit-staff="${escapeHtml(s.id)}">Düzenle</button><button class="icon-btn danger" data-delete-staff="${escapeHtml(s.id)}">Sil</button></div></div>`).join('') || '<p>Henüz ekip üyesi eklenmedi.</p>';
    }
    function editStaff(id) {
        const s = (state.staff || []).find(x => x.id === id);
        if (!s) return; switchTab('staff');
        $('staffId').value = s.id; $('staffName').value = s.name || ''; $('staffRole').value = s.role || ''; $('staffImage').value = (s.image && !s.image.startsWith('data:')) ? s.image : '';
        tempStaffImage = s.image || ''; $('staffPreview').src = s.image || ''; $('staffBio').value = s.bio || ''; window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    async function saveStaff(e) {
        e.preventDefault();
        const id = $('staffId').value || uid('s');
        const item = { id, name: $('staffName').value.trim(), role: $('staffRole').value.trim(), image: tempStaffImage || $('staffImage').value.trim() || 'assets/icon.png', bio: $('staffBio').value.trim() };
        if (!Array.isArray(state.staff)) state.staff = [];
        const idx = state.staff.findIndex(x => x.id === id);
        if (idx > -1) state.staff[idx] = item; else state.staff.unshift(item);
        if (!await saveData()) return; resetStaffForm(); renderStaffAdmin(); renderDashboard(); toast('Kadro kaydedildi.');
    }

    function resetBlogForm() { $('blogForm').reset(); $('blogId').value = ''; tempBlogImage = ''; const p = $('blogPreview'); if (p) p.removeAttribute('src'); }
    function renderBlogAdmin() {
        const list = $('blogAdminList');
        if (!list) return;
        list.innerHTML = (state.blogs || []).map(normalizeBlog).map(b => `<div class="admin-item"><div><h3>${escapeHtml(b.title)} <small>${escapeHtml(b.category || 'Merak Edilenler')}</small></h3><p>/${escapeHtml(b.slug)}\n${escapeHtml(b.summary || firstLine(b.content) || '')}</p></div><div class="admin-item-actions"><button class="icon-btn" data-edit-blog="${escapeHtml(b.id)}">Düzenle</button><button class="icon-btn danger" data-delete-blog="${escapeHtml(b.id)}">Sil</button></div></div>`).join('') || '<p>Henüz yazı eklenmedi.</p>';
    }
    function editBlog(id) {
        const b = (state.blogs || []).find(x => x.id === id);
        if (!b) return; switchTab('blog');
        $('blogId').value = b.id; $('blogCategory').value = b.category || ''; $('blogTitle').value = b.title || ''; $('blogSummary').value = b.summary || ''; $('blogContent').value = b.content || '';
        $('blogImage').value = (b.image && !b.image.startsWith('data:')) ? b.image : ''; tempBlogImage = b.image || ''; if ($('blogPreview')) $('blogPreview').src = b.image || '';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    async function saveBlog(e) {
        e.preventDefault();
        const id = $('blogId').value || uid('b');
        const existing = (state.blogs || []).find(x => x.id === id) || {};
        const title = $('blogTitle').value.trim();
        const item = normalizeBlog({ ...existing, id, slug: existing.slug || slugifyTR(title), category: $('blogCategory').value.trim(), title, summary: $('blogSummary').value.trim(), image: tempBlogImage || $('blogImage').value.trim(), content: $('blogContent').value.trim() });
        if (!Array.isArray(state.blogs)) state.blogs = [];
        const idx = state.blogs.findIndex(x => x.id === id);
        if (idx > -1) state.blogs[idx] = item; else state.blogs.unshift(item);
        if (!await saveData()) return; resetBlogForm(); renderBlogAdmin(); renderDashboard(); toast('Merak edilenler yazısı kaydedildi.');
    }

    function resetHeroBannerForm() {
        const ids = ['heroBannerId', 'heroBannerImage', 'heroBannerTitle', 'heroBannerSubtitle'];
        ids.forEach(id => { if ($(id)) $(id).value = ''; });
        if ($('heroBannerTextColor')) $('heroBannerTextColor').value = '#ffffff';
        if ($('heroBannerTextPosition')) $('heroBannerTextPosition').value = 'left';
        tempHeroBannerImage = '';
        const p = $('heroBannerPreview'); if (p) p.removeAttribute('src');
    }

    function reorderHeroBanner(fromId, toId) {
        if (!Array.isArray(state.settings.heroBanners) || !fromId || !toId || fromId === toId) return false;
        const arr = state.settings.heroBanners;
        const fromIndex = arr.findIndex(x => String(x.id) === String(fromId));
        const toIndex = arr.findIndex(x => String(x.id) === String(toId));
        if (fromIndex < 0 || toIndex < 0 || fromIndex === toIndex) return false;
        const [item] = arr.splice(fromIndex, 1);
        arr.splice(toIndex, 0, item);
        return true;
    }

    function renderHeroBannerAdmin() {
        const list = $('heroBannerAdminList');
        if (!list) return;
        const banners = getHeroBanners();
        list.innerHTML = banners.map((b, i) => `<div class="admin-item hero-banner-admin-item" draggable="true" data-hero-banner-id="${escapeHtml(b.id)}"><span class="drag-handle hero-banner-drag" title="Tut sürükle">☰</span><img src="${escapeHtml(b.image)}" onerror="this.src='assets/hero.svg'" alt=""><div><h3>${i + 1}. ${escapeHtml(b.title || 'Banner')}</h3><p>${escapeHtml(b.subtitle || '')} Yazı konumu: ${escapeHtml(b.textPosition || 'left')} • Yazı rengi: ${escapeHtml(b.textColor || '#ffffff')}</p></div><div class="admin-item-actions"><button class="icon-btn" type="button" data-edit-hero-banner="${escapeHtml(b.id)}">Düzenle</button><button class="icon-btn danger" type="button" data-delete-hero-banner="${escapeHtml(b.id)}">Sil</button></div></div>`).join('') || '<p>Henüz banner eklenmedi.</p>';
    }

    async function saveHeroBanner() {
        if (!Array.isArray(state.settings.heroBanners)) state.settings.heroBanners = [];
        const id = $('heroBannerId').value || uid('hb');
        const image = tempHeroBannerImage || $('heroBannerImage').value.trim() || 'assets/hero.svg';
        const title = $('heroBannerTitle').value.trim() || $('setHeroTitle').value.trim() || DEFAULT_DATA.settings.heroTitle;
        const subtitle = $('heroBannerSubtitle').value.trim() || $('setHeroSubtitle').value.trim() || DEFAULT_DATA.settings.heroSubtitle;
        const textColor = $('heroBannerTextColor').value || '#ffffff';
        const textPosition = $('heroBannerTextPosition').value || 'left';

        const item = { id, image, title, subtitle, textColor, textPosition };
        const idx = state.settings.heroBanners.findIndex(x => x.id === id);
        if (idx > -1) state.settings.heroBanners[idx] = item; else state.settings.heroBanners.push(item);

        if (!await saveData()) return; resetHeroBannerForm(); renderHeroBannerAdmin(); applySettings(); toast('Banner kaydedildi.');
    }

    function editHeroBanner(id) {
        const b = getHeroBanners().find(x => x.id === id);
        if (!b) return;
        $('heroBannerId').value = b.id; $('heroBannerImage').value = b.image && !b.image.startsWith('data:') ? b.image : ''; $('heroBannerTitle').value = b.title || ''; $('heroBannerSubtitle').value = b.subtitle || ''; $('heroBannerTextColor').value = b.textColor || '#ffffff'; $('heroBannerTextPosition').value = b.textPosition || 'left';
        tempHeroBannerImage = b.image || '';
        if ($('heroBannerPreview')) $('heroBannerPreview').src = b.image || '';
    }

    function fillSettingsForm() {
        const s = state.settings;
        $('setPhone').value = s.phone || ''; $('setPhone2').value = s.phone2 || ''; $('setWhatsapp').value = s.whatsapp || ''; $('setEmail').value = s.email || ''; $('setWebsite').value = s.website || '';
        if ($('setInstagram')) $('setInstagram').value = s.instagram || 'hazeynturizm';
        $('setAddress').value = s.address || ''; $('setHeroTitle').value = s.heroTitle || ''; $('setHeroSubtitle').value = s.heroSubtitle || '';
        if ($('setHeroMode')) $('setHeroMode').value = s.heroMode || 'single';
        if ($('setStaffBannerKicker')) $('setStaffBannerKicker').value = s.staffBannerKicker || DEFAULT_DATA.settings.staffBannerKicker;
        if ($('setStaffBannerTitle')) $('setStaffBannerTitle').value = s.staffBannerTitle || DEFAULT_DATA.settings.staffBannerTitle;
        if ($('setStaffBannerSubtitle')) $('setStaffBannerSubtitle').value = s.staffBannerSubtitle || DEFAULT_DATA.settings.staffBannerSubtitle;
        if ($('setStaffBannerImage')) $('setStaffBannerImage').value = s.staffBannerImage && !String(s.staffBannerImage).startsWith('data:') ? s.staffBannerImage : '';
        tempStaffBannerImage = s.staffBannerImage || '';
        if ($('staffBannerPreview')) $('staffBannerPreview').src = s.staffBannerImage || DEFAULT_DATA.settings.staffBannerImage;
        if ($('setBlogBannerKicker')) $('setBlogBannerKicker').value = s.blogBannerKicker || DEFAULT_DATA.settings.blogBannerKicker;
        if ($('setBlogBannerTitle')) $('setBlogBannerTitle').value = s.blogBannerTitle || DEFAULT_DATA.settings.blogBannerTitle;
        if ($('setBlogBannerSubtitle')) $('setBlogBannerSubtitle').value = s.blogBannerSubtitle || DEFAULT_DATA.settings.blogBannerSubtitle;
        if ($('setBlogBannerImage')) $('setBlogBannerImage').value = s.blogBannerImage && !String(s.blogBannerImage).startsWith('data:') ? s.blogBannerImage : '';
        tempBlogBannerImage = s.blogBannerImage || '';
        if ($('blogBannerPreview')) $('blogBannerPreview').src = s.blogBannerImage || DEFAULT_DATA.settings.blogBannerImage;
        if ($('setSearchConsoleVerification')) $('setSearchConsoleVerification').value = s.searchConsoleVerification || '';
        if ($('setGoogleMapsEmbedUrl')) $('setGoogleMapsEmbedUrl').value = s.googleMapsEmbedUrl || '';
        if ($('setOfficeImages')) $('setOfficeImages').value = normalizeImageArray(s.officeImages).join('\n');
        if ($('setGa4MeasurementId')) $('setGa4MeasurementId').value = s.ga4MeasurementId || '';
        if ($('setMetaPixelId')) $('setMetaPixelId').value = s.metaPixelId || '';
        if ($('setGoogleAdsId')) $('setGoogleAdsId').value = s.googleAdsId || '';
        if ($('setGoogleAdsWhatsappLabel')) $('setGoogleAdsWhatsappLabel').value = s.googleAdsWhatsappLabel || '';
        if ($('setGoogleAdsPhoneLabel')) $('setGoogleAdsPhoneLabel').value = s.googleAdsPhoneLabel || '';
        if ($('setGoogleAdsFormLabel')) $('setGoogleAdsFormLabel').value = s.googleAdsFormLabel || '';
        renderHeroBannerAdmin();
    }

    async function saveSettings(e) {
        e.preventDefault();
        state.settings = {
            ...state.settings,
            phone: $('setPhone').value.trim(), phone2: $('setPhone2').value.trim(), whatsapp: $('setWhatsapp').value.trim(), email: $('setEmail').value.trim(), website: $('setWebsite').value.trim(),
            instagram: ($('setInstagram') ? $('setInstagram').value.trim().replace('@', '') : (state.settings.instagram || 'hazeynturizm')),
            address: $('setAddress').value.trim(), heroTitle: $('setHeroTitle').value.trim(), heroSubtitle: $('setHeroSubtitle').value.trim(),
            heroMode: ($('setHeroMode') ? $('setHeroMode').value : (state.settings.heroMode || 'single')),
            staffBannerKicker: $('setStaffBannerKicker')?.value.trim() || DEFAULT_DATA.settings.staffBannerKicker,
            staffBannerTitle: $('setStaffBannerTitle')?.value.trim() || DEFAULT_DATA.settings.staffBannerTitle,
            staffBannerSubtitle: $('setStaffBannerSubtitle')?.value.trim() || DEFAULT_DATA.settings.staffBannerSubtitle,
            staffBannerImage: tempStaffBannerImage || $('setStaffBannerImage')?.value.trim() || state.settings.staffBannerImage || DEFAULT_DATA.settings.staffBannerImage,
            blogBannerKicker: $('setBlogBannerKicker')?.value.trim() || DEFAULT_DATA.settings.blogBannerKicker,
            blogBannerTitle: $('setBlogBannerTitle')?.value.trim() || DEFAULT_DATA.settings.blogBannerTitle,
            blogBannerSubtitle: $('setBlogBannerSubtitle')?.value.trim() || DEFAULT_DATA.settings.blogBannerSubtitle,
            blogBannerImage: tempBlogBannerImage || $('setBlogBannerImage')?.value.trim() || state.settings.blogBannerImage || DEFAULT_DATA.settings.blogBannerImage,
            searchConsoleVerification: $('setSearchConsoleVerification')?.value.trim() || '',
            googleMapsEmbedUrl: $('setGoogleMapsEmbedUrl')?.value.trim() || '',
            officeImages: linesToList($('setOfficeImages')?.value),
            ga4MeasurementId: $('setGa4MeasurementId')?.value.trim() || '',
            metaPixelId: $('setMetaPixelId')?.value.trim() || '',
            googleAdsId: $('setGoogleAdsId')?.value.trim() || '',
            googleAdsWhatsappLabel: $('setGoogleAdsWhatsappLabel')?.value.trim() || '',
            googleAdsPhoneLabel: $('setGoogleAdsPhoneLabel')?.value.trim() || '',
            googleAdsFormLabel: $('setGoogleAdsFormLabel')?.value.trim() || ''
        };
        if (!await saveData()) return; toast('Ayarlar kaydedildi.');
    }

    function renderPassengerTourSelect(selectedId = '') {
        const select = $('listTourSelect'); if (!select) return;
        const current = selectedId || $('listTourId')?.value || '';
        const options = state.tours.map(t => `<option value="${escapeHtml(t.id)}" data-search-date="${escapeHtml(t.departureDate||'')}" ${t.id === current ? 'selected' : ''}>${escapeHtml(t.title)} - ${escapeHtml(t.type === 'umre' ? 'Umre' : t.type === 'hac' ? 'Hac' : 'Yurt İçi')}${IS_APP_MODE&&t.departureDate?' · '+escapeHtml(formatDateTR(t.departureDate)):''}</option>`).join('');
        select.innerHTML = '<option value="">Tur seçin</option>' + options;
    }

    function roomLabel(roomPeople) {
        const v = String(roomPeople || '').trim();
        if (!v) return 'Oda bilgisi seçilmemiş';
        return `${v} Kişilik Odalar`;
    }

    function roomOrderValue(roomPeople) {
        const v = String(roomPeople || '').replace('+', '');
        const n = parseInt(v, 10);
        if (Number.isFinite(n)) return n;
        return 99;
    }

    function groupPassengersByRoom(passengers) {
        const groups = new Map();
        (passengers || []).forEach((p, originalIndex) => {
            const key = String(p.roomPeople || p.room || '').trim() || 'secilmedi';
            if (!groups.has(key)) groups.set(key, []);
            const sourceIndex = Number.isInteger(p._sourceIndex) ? p._sourceIndex : originalIndex;
            groups.get(key).push({ ...p, _originalIndex: sourceIndex });
        });
        return Array.from(groups.entries()).sort((a, b) => roomOrderValue(a[0]) - roomOrderValue(b[0])).map(([key, items]) => ({ key, title: roomLabel(key === 'secilmedi' ? '' : key), items }));
    }

    function splitPassengerName(fullName) {
        const parts = String(fullName || '').trim().replace(/\s+/g, ' ').split(' ').filter(Boolean);
        if (parts.length < 2) return { firstName: parts[0] || '', surname: '' };
        return { firstName: parts.slice(0, -1).join(' '), surname: parts[parts.length - 1] };
    }

    function roomingTypeLabel(roomPeople) {
        return ({ '1': 'TEKLİ', '2': 'İKİLİ', '3': 'ÜÇLÜ', '4': 'DÖRTLÜ', '5+': '5+ KİŞİLİK' })[String(roomPeople || '')] || 'BELİRSİZ';
    }

    function createRoomAssignments(passengers) {
        return window.TurizmPassengerRegistration.rooms(passengers);
    }

    function normalizeNameForSort(value) {
        return String(value || '').trim().replace(/\s+/g, ' ').toLocaleUpperCase('tr-TR');
    }

    function getSurname(name) {
        const parts = normalizeNameForSort(name).split(' ').filter(Boolean);
        return parts.length ? parts[parts.length - 1] : '';
    }

    function sortPassengersForRooms(passengers) {
        return (passengers || []).map((p, index) => ({ ...p, _sortIndex: index })).sort((a, b) => {
            const roomDiff = roomOrderValue(a.roomPeople || a.room) - roomOrderValue(b.roomPeople || b.room);
            if (roomDiff) return roomDiff;
            const surnameDiff = getSurname(a.name).localeCompare(getSurname(b.name), 'tr');
            if (surnameDiff) return surnameDiff;
            const nameDiff = normalizeNameForSort(a.name).localeCompare(normalizeNameForSort(b.name), 'tr');
            if (nameDiff) return nameDiff;
            return a._sortIndex - b._sortIndex;
        }).map(({ _sortIndex, ...p }) => p);
    }

    function passengersForList(list) {
        const passengers = (list && Array.isArray(list.passengers)) ? list.passengers : [];
        const indexed = passengers.map((passenger, index) => ({ ...passenger, ...(IS_APP_MODE ? window.TurizmPassengerRegistration.currentSeat(state.tourBusPlans?.[list.tourId], list.id, passenger) : {}), _sourceIndex: index }));
        return list && surnameSortedLists.has(list.id) ? sortPassengersForRooms(indexed) : indexed;
    }

    let passengerRelationsTimer;
    function schedulePassengerRelations() { clearTimeout(passengerRelationsTimer); passengerRelationsTimer = setTimeout(refreshPassengerRelations, 120); }
    function refreshPassengerRelations() {
        const rows = [...($('passengerTable')?.querySelectorAll('tbody tr') || [])];
        const people = rows.map((row, index) => ({ id: row.dataset.passengerId, name: row.querySelector('.p-name').value.trim(), index }));
        rows.forEach(row => {
            const select = row.querySelector('.p-relative-person');
            const relationship = row.querySelector('.p-relationship').value;
            const active = Boolean(relationship && relationship !== 'Kendisi');
            if (!active) select.dataset.selected = '';
            const selected = select.dataset.selected || '';
            const candidates = active ? people.filter(p => p.id !== row.dataset.passengerId && p.name) : [];
            select.innerHTML = '<option value="">Kişi seçin</option>' + candidates.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${p.index + 1}. yolcu)</option>`).join('');
            if (selected && !candidates.some(p => p.id === selected)) select.insertAdjacentHTML('beforeend', `<option value="${escapeHtml(selected)}">Kişi artık listede yok — yeniden seçin</option>`);
            select.value = selected; select.disabled = !active;
        });
    }

    function passengerRow(p = {}) {
        const tr = document.createElement('tr');
        const gender = p.gender || '';
        const roomPeople = p.roomPeople || p.room || '';
        const accounting = clone(p.accounting || { agreedPrice: '', currency: '', priceSource: 'room', payments: [] });
        const tourId = $('listTourSelect')?.value || $('listTourId')?.value || workspaceTourId();
        const tour = state?.tours?.find(item => item.id === tourId);
        const defaultCurrency = passengerTourPrice(tour, p).currency;
        const lockedCurrency = window.TurizmPassengerRegistration.hasPayments(accounting);
        const rowCurrency = (lockedCurrency || accounting.priceSource === 'custom') && accounting.currency ? accounting.currency : defaultCurrency;
        tr.dataset.passengerId = p.id || uid('p_');
        tr.dataset.priceSource = accounting.priceSource === 'custom' ? 'custom' : 'room';
        tr._accounting = accounting;
        tr._createdBy = clone(p.createdBy || null);
        // Yolcu düzenleyicisi Nusuk alanını göstermez ama kaydederken korur.
        tr._nusuk = p.nusuk ? clone(p.nusuk) : null;
        // Odalama ekranındaki oda yeri; oda tipi değişirse bırakılır.
        tr._roomSlot = p.roomSlot || '';
        tr._roomType = String(roomPeople);
        tr._document = Object.fromEntries(['identityNo', 'identityEnd', 'nationality', 'issuingCountry', 'placeOfBirth', 'issuingAuthority', 'documentReadAt', 'documentVerification'].filter(key => p[key]).map(key => [key, p[key]]));
        tr.innerHTML = `
        <td><textarea class="p-name" rows="2" placeholder="Ad Soyad">${escapeHtml(p.name || '')}</textarea></td>
        <td><select class="p-gender"><option value="">Seç</option><option ${gender === 'Kadın' ? 'selected' : ''}>Kadın</option><option ${gender === 'Erkek' ? 'selected' : ''}>Erkek</option></select></td>
        <td><input class="p-tc" value="${escapeHtml(p.tc || '')}" placeholder="TC No" inputmode="numeric"></td>
        <td><input class="p-phone" value="${escapeHtml(p.phone || '')}" placeholder="05xx" inputmode="tel"></td>
        <td><input class="p-passport" value="${escapeHtml(p.passportNo || '')}" placeholder="Pasaport No"></td>
        <td><input class="p-birth" type="date" value="${escapeHtml(p.birthDate || '')}"></td>
        <td><input class="p-pass-start" type="date" value="${escapeHtml(p.passportStart || '')}"></td>
        <td><input class="p-pass-end" type="date" value="${escapeHtml(p.passportEnd || '')}"></td>
        <td><select class="p-room-people"><option value="">Seç</option>${['1', '2', '3', '4', '5+'].map(v => `<option value="${v}" ${String(roomPeople) === v ? 'selected' : ''}>${v} Kişilik</option>`).join('')}</select></td>
        <td class="passenger-relationship-cell"><select class="p-relationship"><option value="">Seç</option>${window.TurizmPassengerRegistration.relationships.map(v => `<option value="${v}" ${v === (p.relationship ?? (p.id ? '' : 'Kendisi')) ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
        <td class="passenger-relative-cell"><select class="p-relative-person" data-selected="${escapeHtml(p.relativePassengerId || '')}"><option value="">Kişi seçin</option></select></td>
        <td><select class="p-room-group"><option value="">Grup yok</option>${window.TurizmPassengerRegistration.letters.map(v => `<option value="${v}" ${v === p.roomGroup ? 'selected' : ''}>${v}</option>`).join('')}</select></td>
        <td><input class="p-bus-no" type="number" min="1" max="20" step="1" inputmode="numeric" value="${escapeHtml(p.busNo || '')}" placeholder="Örn: 1"></td>
        <td><input class="p-seat-no" type="number" min="1" max="999" step="1" inputmode="numeric" autocomplete="off" value="${escapeHtml(p.seatNo || '')}" placeholder="Seç veya yaz"></td>
        <td><input class="p-guide-name" maxlength="80" autocomplete="off" value="${escapeHtml(p.guideName || (p.guideBusNo ? window.TurizmPassengerRegistration.guide(passengerFormPlan(), p).name : ''))}" placeholder="Yaz veya seç"></td>
        <td class="desktop-only passenger-price-cell"><input class="p-custom-price" type="number" min="0" step="0.01" value="${escapeHtml(accounting.agreedPrice)}" placeholder="Otomatik"></td>
        <td class="desktop-only"><select class="p-custom-currency" ${lockedCurrency ? 'disabled title="Tahsilatı bulunan kaydın para birimi korunur."' : ''}>${['USD', 'EUR', 'TRY'].map(currency => `<option value="${currency}" ${currency === rowCurrency ? 'selected' : ''}>${currency === 'TRY' ? 'TL' : currency}</option>`).join('')}</select></td>
        <td><input class="p-mekke-room-no" value="${escapeHtml(p.mekkeRoomNo || p.roomNo || '')}" placeholder="Örn: M-305"></td>
        <td><input class="p-medine-room-no" value="${escapeHtml(p.medineRoomNo || p.roomNo || '')}" placeholder="Örn: D-214"></td>
        <td><input class="p-note" value="${escapeHtml(p.note || '')}" placeholder="Not"></td>
        <td><button type="button" class="icon-btn danger remove-row">Sil</button></td>`;
        const labels = ['Ad Soyad','Cinsiyet','TC No','Telefon Numarası','Pasaport Numarası','Doğum Tarihi','Pasaport Başlangıç','Pasaport Bitiş','Oda Kaç Kişilik','Yolcunun Yakınlığı','Kimin Yakını?','Oda Yakınlığı (A–Z)','Otobüs No','Koltuk No','Otobüs Hocası','Kişiye Özel Fiyat','Para Birimi','Mekke Oda No','Medine Oda No','Not',''];
        [...tr.cells].forEach((cell,i)=>{cell.dataset.label=labels[i];const field=cell.querySelector('input,select,textarea');if(field)field.setAttribute('aria-label',labels[i]);});
        $('passengerTable').querySelector('tbody').appendChild(tr);
        tr.querySelector('.p-name').addEventListener('input', schedulePassengerRelations);
        tr.querySelector('.p-relationship').addEventListener('change', refreshPassengerRelations);
        tr.querySelector('.p-relative-person').addEventListener('change', e => { e.target.dataset.selected = e.target.value; });
        const seatInput = tr.querySelector('.p-seat-no'), guideInput = tr.querySelector('.p-guide-name');
        seatInput.addEventListener('focus', () => openSeatPicker(tr));
        seatInput.addEventListener('click', () => openSeatPicker(tr));
        guideInput.addEventListener('focus', () => openGuidePicker(tr));
        guideInput.addEventListener('input', () => openGuidePicker(tr));
        guideInput.addEventListener('change', () => applyGuideBus(tr, false));
        const priceInput = tr.querySelector('.p-custom-price');
        if (priceInput) priceInput.addEventListener('input', () => { tr.dataset.priceSource = 'custom'; });
        const currencyInput = tr.querySelector('.p-custom-currency');
        if (currencyInput) currencyInput.addEventListener('change', () => { tr.dataset.priceSource = 'custom'; });
        if (IS_APP_MODE && tr.dataset.priceSource !== 'custom' && roomPeople && !lockedCurrency) syncPassengerRowPrice(tr, true);
    }

    function passengerFormPlan() {
        const tourId = $('listTourSelect')?.value || $('listTourId')?.value || '';
        return state?.tourBusPlans?.[tourId];
    }

    let rowPicker = null, rowPickerReady = false;
    function closeRowPicker() { rowPicker?.remove(); rowPicker = null; }
    // Small anchored chooser; the browser's datalist opens a full-height list of every seat.
    function openRowPicker(input, items, onPick, className, markup) {
        closeRowPicker();
        if ((!items.length && !markup) || document.activeElement !== input) return;
        if (!rowPickerReady) {
            rowPickerReady = true;
            const outside = e => { if (rowPicker && e.target !== rowPicker._input && !rowPicker.contains(e.target)) closeRowPicker(); };
            document.addEventListener('focusin', outside);
            document.addEventListener('mousedown', outside);
            document.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Tab') closeRowPicker(); });
            window.addEventListener('scroll', outside, true);
            window.addEventListener('resize', closeRowPicker);
        }
        const box = document.createElement('div');
        box.className = 'row-picker ' + className;
        box.setAttribute('role', 'listbox');
        box.innerHTML = markup || items.map((item, index) => `<button type="button" role="option" data-index="${index}" class="${item.muted ? 'muted' : ''}" title="${escapeHtml(item.title || item.text)}">${escapeHtml(item.text)}${item.hint ? `<small>${escapeHtml(item.hint)}</small>` : ''}</button>`).join('');
        box.addEventListener('mousedown', e => e.preventDefault());
        box.addEventListener('click', e => {
            const button = e.target.closest('button');
            if (!button || button.disabled || !button.dataset.index) return;
            const item = items[Number(button.dataset.index)];
            closeRowPicker(); onPick(item);
        });
        document.body.appendChild(box);
        const rect = input.getBoundingClientRect();
        const below = rect.bottom + 4 + box.offsetHeight <= window.innerHeight;
        box.style.left = Math.max(4, Math.min(rect.left, window.innerWidth - box.offsetWidth - 4)) + 'px';
        box.style.top = (below ? rect.bottom + 4 : Math.max(4, rect.top - 4 - box.offsetHeight)) + 'px';
        rowPicker = box; rowPicker._input = input;
    }

    // Free seats of the row's bus: seats held by other lists and by other rows of this form are left out.
    function openSeatPicker(tr) {
        const input = tr.querySelector('.p-seat-no'), busNo = tr.querySelector('.p-bus-no').value.trim();
        const taken = [...$('passengerTable').querySelectorAll('tbody tr')].filter(row => row !== tr && row.querySelector('.p-bus-no').value.trim() === busNo).map(row => row.querySelector('.p-seat-no').value.trim()).filter(Boolean);
        const map = window.TurizmPassengerRegistration.seatMap(passengerFormPlan(), $('listId')?.value || '', busNo, taken);
        if (!map) { closeRowPicker(); return; }
        const items = [];
        const seat = cell => {
            if (!cell) return '<span class="mini-seat-gap"></span>';
            const index = items.push({ value: cell.label }) - 1;
            const state = !cell.free ? 'Dolu' : cell.staff ? 'Görevli yeri · boş' : 'Boş';
            return `<button type="button" role="option" data-index="${index}" class="mini-seat ${cell.free ? '' : 'taken'} ${cell.staff ? 'staff' : ''} ${cell.label === input.value.trim() ? 'current' : ''}" ${cell.free ? '' : 'disabled'} title="${escapeHtml(cell.label + ' · ' + state)}">${escapeHtml(cell.label)}</button>`;
        };
        const side = (cells, door) => door && cells.every(cell => !cell) ? `<span class="mini-door" style="grid-column: span ${cells.length}">kapı</span>` : cells.map(seat).join('');
        const columns = `repeat(${map.leftPerRow}, 30px) 14px repeat(${map.rightPerRow}, 30px)`;
        const markup = `<div class="mini-bus-head"><b>${escapeHtml(map.name)}</b><span>Ön · şoför</span></div>`
            + map.rows.map(row => `<div class="mini-bus-row" style="grid-template-columns: ${columns}">${side(row.left, row.door && row.doorSide === 'left')}<span class="mini-aisle"></span>${side(row.right, row.door && row.doorSide === 'right')}</div>`).join('')
            + (map.rear.length ? `<div class="mini-bus-rear">${map.rear.map(seat).join('')}</div>` : '')
            + '<div class="mini-bus-legend"><span><i class="free"></i>Boş</span><span><i class="taken"></i>Dolu</span><span><i class="staff"></i>Görevli</span></div>';
        openRowPicker(input, items, item => {
            input.value = item.value;
            input.dispatchEvent(new Event('input', { bubbles: true })); input.dispatchEvent(new Event('change', { bubbles: true }));
        }, 'seat-picker', markup);
    }

    function openGuidePicker(tr) {
        const input = tr.querySelector('.p-guide-name'), query = window.TurizmBusPlan.fold(input.value.trim());
        const items = window.TurizmPassengerRegistration.guideChoices(passengerFormPlan()).filter(g => !query || window.TurizmBusPlan.fold(g.name).includes(query)).map(g => ({ ...g, text: g.name, hint: `${g.busNo}. otobüs` }));
        openRowPicker(input, items, item => {
            input.value = item.name;
            input.dispatchEvent(new Event('change', { bubbles: true }));
            applyGuideBus(tr, true);
        }, 'guide-picker');
    }

    // Choosing a guide who leads a bus writes that bus number; a changed bus clears the old seat.
    function applyGuideBus(tr, openSeats) {
        const busNo = window.TurizmPassengerRegistration.guideBusFor(passengerFormPlan(), tr.querySelector('.p-guide-name').value);
        if (!busNo) return;
        const busInput = tr.querySelector('.p-bus-no'), seatInput = tr.querySelector('.p-seat-no');
        if (busInput.value.trim() !== busNo) {
            busInput.value = busNo; seatInput.value = '';
            [busInput, seatInput].forEach(el => { el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })); });
        }
        if (openSeats && !seatInput.value) seatInput.focus();
    }

    function passengerGuideText(tourId, p) {
        return window.TurizmPassengerRegistration.guideText(state?.tourBusPlans?.[tourId], p) || '—';
    }

    function syncPassengerRowPrice(tr, force = false) {
        if (!tr || (!force && tr.dataset.priceSource === 'custom') || window.TurizmPassengerRegistration.hasPayments(tr._accounting)) return;
        const tourId = $('listTourSelect')?.value || $('listTourId')?.value || '';
        const tour = state?.tours?.find(item => item.id === tourId);
        const roomPeople = tr.querySelector('.p-room-people')?.value || '';
        const fallback = passengerTourPrice(tour, { roomPeople });
        const amountInput = tr.querySelector('.p-custom-price');
        const currencyInput = tr.querySelector('.p-custom-currency');
        if (amountInput) amountInput.value = fallback.amount > 0 ? String(fallback.amount) : '';
        if (currencyInput && fallback.currency) currencyInput.value = fallback.currency;
        tr.dataset.priceSource = 'room';
    }

    function ensurePassengerRows() {
        const tbody = $('passengerTable')?.querySelector('tbody');
        if (tbody && !tbody.children.length) { passengerRow(); passengerRow(); }
    }

    function clearPassengerForm() {
        $('listId').value = ''; $('listTourId').value = ''; $('listTourSelect').value = ''; $('listTitle').value = ''; $('listDate').value = ''; $('listLeader').value = ''; $('listNotes').value = '';
        if ($('listOriginAirport')) $('listOriginAirport').value = '';
        if ($('listDestinationAirport')) $('listDestinationAirport').value = '';
        $('passengerTable').querySelector('tbody').innerHTML = '';
        passengerRow(); passengerRow(); renderPassengerTourSelect();
        const workspaceTour = state?.tours?.find(t => String(t.id) === workspaceTourId());
        if (workspaceTour) {
            $('listTourSelect').value = workspaceTour.id; $('listTourId').value = workspaceTour.id;
            $('listTitle').value = workspaceTour.title || ''; $('listDate').value = workspaceTour.departureDate || '';
        }
        updatePassengerEditorMode();
        workspaceUI?.checkpoint('tab-passengers');
    }

    function readPassengers() {
        const tourId = $('listTourSelect')?.value || $('listTourId')?.value || '';
        const tour = state?.tours?.find(item => item.id === tourId);
        return Array.from($('passengerTable').querySelectorAll('tbody tr')).map(tr => {
            const roomPeople = tr.querySelector('.p-room-people').value;
            const amountInput = tr.querySelector('.p-custom-price');
            const currencyInput = tr.querySelector('.p-custom-currency');
            const fallback = passengerTourPrice(tour, { roomPeople });
            const typedAmount = Number(amountInput?.value);
            const hasTypedAmount = Boolean(amountInput && amountInput.value !== '' && Number.isFinite(typedAmount) && typedAmount >= 0);
            const priceSource = tr.dataset.priceSource === 'custom' ? 'custom' : 'room';
            if (window.TurizmPassengerRegistration.hasPayments(tr._accounting) && tr._accounting.currency && currencyInput?.value !== tr._accounting.currency) throw Error('Tahsilatı bulunan yolcunun para birimi değiştirilemez. Önce ödeme kayıtlarını kontrol edin.');
            const desktopAccounting = {
                ...(tr._accounting || {}),
                agreedPrice: hasTypedAmount ? typedAmount : fallback.amount,
                currency: currencyInput?.value || fallback.currency || 'TRY',
                priceSource,
                payments: clone(tr._accounting?.payments || [])
            };
            const accounting = IS_APP_MODE ? desktopAccounting : clone(tr._accounting || { agreedPrice: '', currency: '', priceSource: 'room', payments: [] });
            return {
            ...tr._document,
            id: tr.dataset.passengerId || uid('p_'),
            name: tr.querySelector('.p-name').value.trim(),
            gender: tr.querySelector('.p-gender').value.trim(),
            tc: tr.querySelector('.p-tc').value.trim(),
            phone: tr.querySelector('.p-phone').value.trim(),
            passportNo: tr.querySelector('.p-passport').value.trim(),
            birthDate: tr.querySelector('.p-birth').value,
            passportStart: tr.querySelector('.p-pass-start').value,
            passportEnd: tr.querySelector('.p-pass-end').value,
            roomPeople,
            relationship: tr.querySelector('.p-relationship').value,
            relativePassengerId: tr.querySelector('.p-relationship').value && tr.querySelector('.p-relationship').value !== 'Kendisi' ? tr.querySelector('.p-relative-person').value : '',
            roomGroup: tr.querySelector('.p-room-group').value,
            busNo: tr.querySelector('.p-bus-no').value.trim(),
            seatNo: tr.querySelector('.p-seat-no').value.trim(),
            guideName: tr.querySelector('.p-guide-name')?.value.trim() || '',
            mekkeRoomNo: tr.querySelector('.p-mekke-room-no')?.value.trim() || '',
            medineRoomNo: tr.querySelector('.p-medine-room-no')?.value.trim() || '',
            note: tr.querySelector('.p-note').value.trim(),
            createdBy: clone(tr._createdBy || currentActor()),
            accounting,
            ...(tr._roomSlot && roomPeople === tr._roomType ? { roomSlot: tr._roomSlot } : {}),
            ...(tr._nusuk ? { nusuk: clone(tr._nusuk) } : {})
            };
        }).filter(p => p.name || p.gender || p.tc || p.phone || p.passportNo || p.birthDate || p.passportStart || p.passportEnd || p.roomPeople || p.mekkeRoomNo || p.medineRoomNo || p.note || p.roomGroup || p.busNo || p.seatNo);
    }

    let passengerListSaving = false;
    async function savePassengerList() {
        if (passengerListSaving) return;
        passengerListSaving = true;
        const button = $('savePassengerList');
        if (button) { button.disabled = true; button.textContent = 'Kaydediliyor…'; }
        try { await savePassengerListOnce(); }
        catch (error) { toast(error.message || 'Yolcu listesi kaydedilemedi.'); }
        finally {
            passengerListSaving = false;
            if (button) { button.disabled = false; button.textContent = 'Listeyi Kaydet'; }
        }
    }
    // Yolcu formu ödemeleri düzenlemez. Form açıldıktan sonra kesilen ya da iptal edilen makbuzlar,
    // formdaki eski kopya yüzünden Listeyi Kaydet ile silinmesin: kayıttaki güncel ödemeler korunur.
    function keepLivePayments(passengers, existing) {
        const live = new Map((existing?.passengers || []).map(p => [p.id, p.accounting]));
        passengers.forEach(p => {
            const current = live.get(p.id);
            if (!current?.payments?.length) return;
            const payments = new Map((p.accounting?.payments || []).map(item => [item.id, item]));
            current.payments.forEach(item => payments.set(item.id, clone(item)));
            p.accounting = { ...(p.accounting || {}), currency: current.currency || p.accounting?.currency, payments: [...payments.values()] };
        });
    }
    async function savePassengerListOnce() {
        if (!requirePermission('managePassengers')) return;
        const passengers = readPassengers();
        const tourId = $('listTourSelect').value || $('listTourId').value || '';
        const selectedTour = state.tours.find(t => t.id === tourId);
        if (selectedTour && !$('listTitle').value.trim()) $('listTitle').value = selectedTour.title;

        if (!$('listTitle').value.trim()) { toast('Tur seç veya liste başlığı yaz.'); return; }
        if (!passengers.length) { toast('En az 1 yolcu ekle.'); return; }

        const id = $('listId').value || uid('l');
        const existing = state.passengerLists.find(x => x.id === id);
        keepLivePayments(passengers, existing);
        const item = {
            id, tourId, title: $('listTitle').value.trim(), date: $('listDate').value,
            leader: $('listLeader').value.trim(), notes: $('listNotes').value.trim(),
            originAirport: airportCode($('listOriginAirport')?.value),
            destinationAirport: airportCode($('listDestinationAirport')?.value),
            passengers,
            createdBy: clone(existing?.createdBy || currentActor()),
            createdAt: existing?.createdAt || new Date().toISOString()
        };

        const registration = window.TurizmPassengerRegistration;
        registration.validate(passengers);
        const nextLists = state.passengerLists.filter(x => x.id !== id);
        nextLists.unshift(item);
        const changedSeats = registration.changedSeats(existing, item);
        if (IS_APP_MODE && tourId && changedSeats.length) {
            const shared = await sharedBusRequest(currentCompanyId, tourId);
            if ((shared.record || shared.restricted) && changedSeats.some(p => p.busNo)) {
                toast('Bu tur ortak otobüs planına bağlı. Yolcu kaydındaki otobüs/koltuk alanını boş bırakın; ortak koltuğu Otobüs düzeninden seçin.');
                return;
            }
        }
        const nextPlans = IS_APP_MODE ? registration.syncPlans(state.tourBusPlans, nextLists, existing, item) : state.tourBusPlans;
        state.passengerLists = nextLists;
        if (IS_APP_MODE) state.tourBusPlans = nextPlans;
        if (IS_APP_MODE) selectedPassengerTourGroupId = tourId ? `tour:${tourId}` : 'legacy';

        $('listId').value = id;
        if (!await saveData({ keepLocalAccounting: IS_APP_MODE })) return;
        busWorkspace?.reset();
        loadPassengerListForm(state.passengerLists.find(list => list.id === id) || item);
        renderPassengerAdmin(); renderDashboard(); toast('Liste kaydedildi. Yolcu ekleyip aynı listeye kaydetmeye devam edebilirsiniz.');
        const savedCompany = currentCompanyId;
        void sendNewPassengerWelcomeMessages(item, existing).catch(() => {
            if (currentCompanyId === savedCompany) toast('Liste kaydedildi; WhatsApp kayıt mesajı gönderilemedi.');
        });
    }

    function editPassengerList(id) {
        if (workspaceUI && !workspaceUI.canLeave()) return;
        if (!requirePermission('managePassengers')) return;
        const l = state.passengerLists.find(x => x.id === id);
        if (!l) return; switchTab('passengers');
        loadPassengerListForm(l);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function loadPassengerListForm(l) {
        renderPassengerTourSelect(l.tourId || '');
        $('listId').value = l.id; $('listTourId').value = l.tourId || ''; $('listTourSelect').value = l.tourId || ''; $('listTitle').value = l.title || ''; $('listDate').value = l.date || ''; $('listLeader').value = l.leader || ''; $('listNotes').value = l.notes || '';
        if ($('listOriginAirport')) $('listOriginAirport').value = l.originAirport || '';
        if ($('listDestinationAirport')) $('listDestinationAirport').value = l.destinationAirport || '';
        $('passengerTable').querySelector('tbody').innerHTML = '';
        (l.passengers || []).forEach(p => passengerRow({ ...p, ...(IS_APP_MODE ? window.TurizmPassengerRegistration.currentSeat(state.tourBusPlans?.[l.tourId], l.id, p) : {}) }));
        ensurePassengerRows();
        refreshPassengerRelations();
        updatePassengerEditorMode();
        workspaceUI?.checkpoint('tab-passengers');
    }

    function updatePassengerEditorMode() {
        const editing = Boolean($('listId')?.value);
        const heading = $('passengerEditorHeading');
        const hint = $('passengerListSaveHint');
        if (heading) heading.textContent = editing ? 'Yolcu Listesini Düzenle' : 'Yolcu Listesi Oluştur';
        if (hint) hint.textContent = editing
            ? 'Yeni yolcu ekleyip Listeyi Kaydet düğmesine basın; açık olan liste güncellenir.'
            : 'Kaydettikten sonra aynı listede yolcu eklemeye devam edebilirsiniz.';
    }

    function passengerRowHtml(p, i, listId, roomBandClass = '') {
        const originalIndex = typeof p._originalIndex === 'number' ? p._originalIndex : i;
        const list = state.passengerLists.find(x => x.id === listId) || {};
        const flightDate = getListFlightDate(list);
        const status = passportStatus(p, flightDate);
        const warningClass = status.level === 'danger' ? 'passport-warning' : status.level === 'missing' ? 'passport-missing' : '';

        const isSurnameView = surnameSortedLists.has(listId);
        const canManagePassengers = hasPermission('managePassengers');
        return `<tr class="passenger-order-row ${warningClass} ${roomBandClass}" data-list-id="${escapeHtml(listId)}" data-passenger-index="${originalIndex}">
        <td class="drag-cell"><span class="drag-handle" draggable="${isSurnameView || !canManagePassengers ? 'false' : 'true'}" title="${isSurnameView ? 'Oda değiştirmek için soyad görünümünü kapat' : 'Tut ve başka bir yolcunun üstüne bırak: ikisi odalarını değiştirir'}">☰</span> ${i + 1}</td>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.gender)}</td>
        <td>${escapeHtml(p.tc)}</td>
        <td>${escapeHtml(p.phone)}</td>
        <td>${escapeHtml(p.passportNo)}</td>
        <td>${escapeHtml(formatDateDMY(p.birthDate))}</td>
        <td>${escapeHtml(formatDateDMY(p.passportStart))}</td>
        <td>${escapeHtml(formatDateDMY(p.passportEnd))}<span class="passport-status ${status.level}">${escapeHtml(status.label)}</span></td>
        <td><select class="inline-room-people" data-list-id="${escapeHtml(listId)}" data-room-people-index="${originalIndex}" ${canManagePassengers ? '' : 'disabled'}>${['', '1', '2', '3', '4', '5+'].map(v => `<option value="${v}" ${String(p.roomPeople || p.room || '') === v ? 'selected' : ''}>${v ? v + ' Kişilik' : 'Seç'}</option>`).join('')}</select></td>
        <td><input class="inline-room-no" data-list-id="${escapeHtml(listId)}" data-room-field="mekkeRoomNo" data-room-no-index="${originalIndex}" value="${escapeHtml(p.mekkeRoomNo || p.roomNo || '')}" placeholder="Mekke" ${canManagePassengers ? '' : 'disabled'}></td>
        <td><input class="inline-room-no" data-list-id="${escapeHtml(listId)}" data-room-field="medineRoomNo" data-room-no-index="${originalIndex}" value="${escapeHtml(p.medineRoomNo || p.roomNo || '')}" placeholder="Medine" ${canManagePassengers ? '' : 'disabled'}></td>
        <td>${escapeHtml(p.note)}</td><td>${escapeHtml(window.TurizmPassengerRegistration.relationshipText(p, list.passengers))}</td><td>${escapeHtml(p.roomGroup || '—')}</td><td>${escapeHtml(p.busNo || '—')}</td><td>${escapeHtml(p.seatNo || '—')}</td><td>${escapeHtml(passengerGuideText(list.tourId, p))}</td>
    </tr>`;
    }

    // Detay tablosu ve PDF, odalama önizlemesiyle aynı odaları gösterir: satırlar oda oda sıralanır,
    // renk bandı her odada değişir.
    function passengerRoomBlocks(l) {
        const blocks = [];
        createRoomAssignments(passengersForList(l)).forEach(room => {
            let block = blocks.find(item => item.key === room.roomPeople);
            if (!block) blocks.push(block = { key: room.roomPeople, title: roomLabel(room.roomPeople === 'secilmedi' ? '' : room.roomPeople), items: [] });
            const band = room.roomIndexInType % 2 === 0 ? 'room-band-blue' : 'room-band-gold';
            room.occupants.forEach(p => block.items.push({ ...p, _originalIndex: p._sourceIndex, _band: band }));
        });
        return blocks;
    }

    function passengerRoomGroupsHtml(l) {
        const groups = passengerRoomBlocks(l);
        if (!groups.length) return '<div class="empty small">Bu listede yolcu bilgisi yok.</div>';
        return groups.map(group => {
            const colorClass = getRoomColorClass(group.title);
            return `<div class="room-group-block ${colorClass}">
            <div class="room-group-title">${escapeHtml(group.title)} <span>${group.items.length} yolcu</span></div>
            <div class="passenger-detail-wrap">
                <table class="passenger-detail-table room-table">
                    <thead><tr><th>Sıra</th><th>Ad Soyad</th><th>Cinsiyet</th><th>TC No</th><th>Telefon</th><th>Pasaport No</th><th>Doğum Tarihi</th><th>Pasaport Başlangıç</th><th>Pasaport Bitiş</th><th>Oda Kaç Kişilik</th><th>Mekke Oda</th><th>Medine Oda</th><th>Not</th><th>Yakınlık</th><th>Oda Grubu</th><th>Otobüs</th><th>Koltuk</th><th>Hoca</th></tr></thead>
                    <tbody>${group.items.map((p, i) => passengerRowHtml(p, i, l.id, p._band)).join('')}</tbody>
                </table>
            </div>
        </div>`;
        }).join('');
    }

    function roomingSheetHtml(l) {
        const includeRelationships = includeRoomingRelationships(l.id);
        const flightDate = getListFlightDate(l);
        const rooms = createRoomAssignments(passengersForList(l));
        const rows = rooms.map(room => room.occupants.map((p, index) => {
            const name = splitPassengerName(p.name);
            const status = passportStatus(p, flightDate);
            const statusClass = status.level === 'danger' ? 'passport-warning' : status.level === 'missing' ? 'passport-missing' : '';
            const rowClass = `${statusClass} ${room.roomIndexInType % 2 === 0 ? 'room-band-blue' : 'room-band-gold'}`;
            const shared = index === 0 ? `<td rowspan="${room.occupants.length}" class="rooming-shared">${room.roomSequence}</td><td rowspan="${room.occupants.length}" class="rooming-shared rooming-type">${escapeHtml(room.roomingLabel)}</td>` : '';
            const mekkeRoomNo = p.mekkeRoomNo || p.roomNo || room.mekkeRoomNo || '';
            const medineRoomNo = p.medineRoomNo || room.medineRoomNo || '';
            return `<tr class="${rowClass}"><td>${p.sheetNo}</td><td>${escapeHtml(name.firstName)}</td><td>${escapeHtml(name.surname)}</td>${shared}<td>${escapeHtml(mekkeRoomNo)}</td><td>${escapeHtml(medineRoomNo)}</td><td>${escapeHtml(p.roomGroup || '—')}</td>${includeRelationships ? `<td class="rooming-relationship">${escapeHtml(window.TurizmPassengerRegistration.relationshipText(p, l.passengers))}</td>` : ''}</tr>`;
        }).join('')).join('');
        return `<div class="rooming-preview">
            <div class="rooming-preview-head"><div><span>${escapeHtml(currentCompany().shortName.toLocaleUpperCase('tr-TR'))}</span><strong>${escapeHtml(l.title)} ODALAMA YERLEŞKESİ</strong></div><small>Excel çıktısıyla aynı düzen</small></div>
            <div class="passenger-detail-wrap"><table class="rooming-table"><thead><tr><th>NO</th><th>İSİM</th><th>SOY İSİM</th><th>SAYI</th><th>ODALAMA</th><th>MEKKE</th><th>MEDİNE</th><th>ODA GRUBU</th>${includeRelationships ? '<th>YAKINLIK</th>' : ''}</tr></thead><tbody>${rows || `<tr><td colspan="${includeRelationships ? 9 : 8}">Yolcu bulunamadı.</td></tr>`}</tbody></table></div>
        </div>`;
    }

    function passengerListCard(l) {
        const tourTitle = (state.tours.find(t => t.id === l.tourId) || {}).title || l.title || '-';
        const total = (l.passengers || []).length;
        const males = (l.passengers || []).filter(p => p.gender === 'Erkek').length;
        const females = (l.passengers || []).filter(p => p.gender === 'Kadın').length;
        const flightDate = getListFlightDate(l);
        const infants = (l.passengers || []).filter(p => passengerFlightAgeGroup(p.birthDate, flightDate) === 'infant').length;
        const children = (l.passengers || []).filter(p => passengerFlightAgeGroup(p.birthDate, flightDate) === 'child').length;
        const expiringCount = (l.passengers || []).filter(p => isPassportExpiring(p.passportEnd, flightDate)).length;
        const route = [airportCode(l.originAirport), airportCode(l.destinationAirport)].filter(Boolean).join('-') || '-';
        const ageSummary = IS_APP_MODE
            ? ` &nbsp; <b class="passenger-age-label infant">Bebek:</b> <span class="passenger-age-count infant">${infants}</span> &nbsp; <b class="passenger-age-label child">Çocuk:</b> <span class="passenger-age-count child">${children}</span>`
            : '';

        return `<div class="passenger-list-card" data-list-card="${escapeHtml(l.id)}">
        <div class="passenger-list-top">
            <div>
                <h3>${escapeHtml(l.title)} <small>${escapeHtml(l.date || '')}</small></h3>
                <p><b>Tur:</b> ${escapeHtml(tourTitle)} &nbsp; <b>Uçuş:</b> ${escapeHtml(formatDateTR(flightDate) || '-')} &nbsp; <b>Parkur:</b> ${escapeHtml(route)} &nbsp; <b>Rehber:</b> ${escapeHtml(l.leader || '-')}</p>
                <p><b>Toplam Yolcu:</b> ${total} &nbsp; <b>Erkek:</b> ${males} &nbsp; <b>Kadın:</b> ${females}${ageSummary} &nbsp; <b class="passport-expiring-count">Pasaportu 6 Aydan Az Kalan:</b> <span class="passport-expiring-count">${expiringCount}</span></p>
                ${l.notes ? `<p><b>Liste Notu:</b> ${escapeHtml(l.notes)}</p>` : ''}
                <p class="hint-text"><b>Odaları kolay düzenle:</b> Odalama Düzenle düğmesiyle yolcuya dokunup gideceği odaya dokun. Detay tablosunda ☰ işaretini bir yolcunun üstüne bırakırsan ikisi odalarını değiştirir; başka kimse kaymaz.</p>
            </div>
            <div class="admin-item-actions">
                ${hasPermission('managePassengers') ? `<button class="icon-btn rooming-board-btn" data-rooming-board="${escapeHtml(l.id)}">Odalama Düzenle</button><button class="icon-btn" data-edit-list="${escapeHtml(l.id)}">Düzenle</button>` : ''}
                <button class="icon-btn surname-toggle-btn ${surnameSortedLists.has(l.id) ? 'active' : ''}" data-surname-toggle="${escapeHtml(l.id)}">${surnameSortedLists.has(l.id) ? 'Manuel Sıraya Dön' : 'Soyada Göre Grupla'}</button>
                ${hasPermission('exportPassengerLists') ? `<button class="icon-btn excel-btn" data-excel-list="${escapeHtml(l.id)}">Excel Oda Listesi</button><button class="icon-btn flight-excel-btn" data-flight-excel-list="${escapeHtml(l.id)}">Excel Uçuş Listesi</button><button class="icon-btn" data-print-list="${escapeHtml(l.id)}" data-ori="portrait">PDF (Dikey)</button><button class="icon-btn" data-print-list="${escapeHtml(l.id)}" data-ori="landscape">PDF (Yatay)</button>` : ''}
                ${hasPermission('deletePassengerLists') ? `<button class="icon-btn danger" data-delete-list="${escapeHtml(l.id)}">Sil</button>` : ''}
            </div>
        </div>
        <div class="rooming-export-options"><label><input type="checkbox" data-rooming-relationships="${escapeHtml(l.id)}" ${includeRoomingRelationships(l.id) ? 'checked' : ''}><span>Yakınlık bilgisini göster <small>Oda listesi önizlemesine ve Excel çıktısına eklenir.</small></span></label></div>
        <input type="checkbox" id="filter-expiring-${escapeHtml(l.id)}" class="filter-expiring-cb">
        <label for="filter-expiring-${escapeHtml(l.id)}" class="filter-expiring-label">Sadece Pasaport Süresi Yetersiz Olanları Göster</label>
        <div class="passenger-room-area">${roomingSheetHtml(l)}<details class="passenger-details" data-details-list-id="${escapeHtml(l.id)}"><summary>Tüm yolcu ve pasaport detaylarını göster</summary>${passengerRoomGroupsHtml(l)}</details></div>
    </div>`;
    }

    // Oda tipi değişen yolcunun fiyatı, özel fiyatı ya da tahsilatı yoksa yeni oda fiyatına geçer.
    function repricePassengerForRoom(l, passenger) {
        if (!IS_APP_MODE || passenger.accounting?.priceSource === 'custom' || window.TurizmPassengerRegistration.hasPayments(passenger.accounting)) return;
        const tour = state.tours.find(item => item.id === l.tourId);
        const fallback = passengerTourPrice(tour, passenger);
        passenger.accounting = { ...(passenger.accounting || {}), agreedPrice: fallback.amount, currency: fallback.currency, priceSource: 'room', payments: passenger.accounting?.payments || [] };
    }

    // Sürükle-bırak artık araya sokmaz: iki yolcu odalarını değiştirir, diğer herkes yerinde kalır.
    async function commitRoomChange(l, nextPassengers, message) {
        const previous = l.passengers;
        const types = new Map(previous.map(p => [p.id, String(p.roomPeople || p.room || '')]));
        l.passengers = nextPassengers;
        l.passengers.forEach(p => { if (types.get(p.id) !== String(p.roomPeople || p.room || '')) repricePassengerForRoom(l, p); });
        if (!await saveData({ keepLocalAccounting: IS_APP_MODE })) { l.passengers = previous; renderPassengerAdmin(); return false; }
        if ($('listId')?.value === l.id && !workspaceUI?.hasChanges('tab-passengers')) loadPassengerListForm(state.passengerLists.find(x => x.id === l.id) || l);
        renderPassengerAdmin(); toast(message);
        return true;
    }

    async function swapPassengerRooms(listId, fromIndex, toIndex) {
        const l = state.passengerLists.find(x => x.id === listId);
        const a = l?.passengers?.[Number(fromIndex)], b = l?.passengers?.[Number(toIndex)];
        if (!a || !b || a === b) return;
        let next;
        try { next = window.TurizmPassengerRegistration.swapRooms(l.passengers, a.id, b.id); } catch (error) { toast(error.message); return; }
        await commitRoomChange(l, next, `${a.name || 'Yolcu'} ile ${b.name || 'yolcu'} odalarını değiştirdi.`);
    }

    // Kenara yaklaşınca en yakın dikey kayan alanı (yoksa sayfayı) kaydırır.
    function dragAutoScroll(e) {
        let box = null;
        for (let node = e.target instanceof Element ? e.target : null; node && node !== document.body && node !== document.documentElement; node = node.parentElement) {
            const overflow = getComputedStyle(node).overflowY;
            if ((overflow === 'auto' || overflow === 'scroll') && node.scrollHeight > node.clientHeight + 4) { box = node; break; }
        }
        const step = (top, bottom) => { const edge = Math.min(90, (bottom - top) / 4), y = e.clientY; return y < top + edge ? -Math.ceil((top + edge - y) / 3) : y > bottom - edge ? Math.ceil((y - bottom + edge) / 3) : 0; };
        if (box) { const rect = box.getBoundingClientRect(), s = step(rect.top, rect.bottom); if (s) box.scrollTop += s; }
        const page = step(0, innerHeight);
        if (page) window.scrollBy(0, page);
    }

    function openRoomingBoard(listId) {
        if (!requirePermission('managePassengers')) return;
        const l = state.passengerLists.find(x => x.id === listId);
        if (!l || !window.TurizmRoomingBoard) return;
        if ($('listId')?.value === l.id && workspaceUI?.hasChanges('tab-passengers')) { toast('Bu liste düzenleme formunda açık ve kaydedilmemiş değişiklik var. Önce Listeyi Kaydet ya da Vazgeç.'); return; }
        const registration = window.TurizmPassengerRegistration;
        window.TurizmRoomingBoard.open({
            title: l.title || 'Yolcu listesi',
            people: (l.passengers || []).map(p => ({ id: p.id, name: p.name, gender: p.gender, roomGroup: registration.group(p), roomPeople: p.roomPeople || p.room || '', relationship: p.relationship || '', relativeId: p.relativePassengerId || '' })),
            layout: registration.roomLayout(l.passengers || []),
            types: registration.roomTypes,
            capacity: registration.roomCapacity,
            confirm: askAppConfirmation,
            toast,
            onSave: async (rooms, waiting) => {
                if (!requirePermission('managePassengers')) return false;
                return commitRoomChange(l, registration.applyRoomLayout(l.passengers, rooms, waiting), 'Odalama kaydedildi.');
            }
        });
    }

    async function updatePassengerRoomField(listId, passengerIndex, field, value) {
        if (!requirePermission('managePassengers')) return;
        const l = state.passengerLists.find(x => x.id === listId);
        if (!l || !l.passengers || !l.passengers[passengerIndex]) return;
        const passenger = l.passengers[passengerIndex];
        passenger[field] = value;
        if (field === 'roomPeople') { delete passenger.roomSlot; repricePassengerForRoom(l, passenger); }
        if (!await saveData({ keepLocalAccounting: IS_APP_MODE && field === 'roomPeople' })) return;
        if (field === 'roomPeople' || field === 'mekkeRoomNo' || field === 'medineRoomNo' || field === 'roomNo') renderPassengerAdmin();
    }

    function normalizeSearchText(value) {
        return slugifyTR(String(value || '').replace(/-/g, ' ')).replace(/-/g, ' ');
    }

    function parseMoneyAmount(value) {
        let raw = String(value ?? '').trim().replace(/[^0-9,.-]/g, '');
        if (!raw) return NaN;
        const sign = raw.startsWith('-') ? -1 : 1;
        raw = raw.replace(/-/g, '');
        if (/^\d{1,3}(\.\d{3})+$/.test(raw)) raw = raw.replace(/\./g, '');
        else if (/^\d{1,3}(,\d{3})+$/.test(raw)) raw = raw.replace(/,/g, '');
        else if (raw.includes('.') && raw.includes(',')) {
            const decimal = raw.lastIndexOf(',') > raw.lastIndexOf('.') ? ',' : '.';
            const thousands = decimal === ',' ? /\./g : /,/g;
            raw = raw.replace(thousands, '').replace(decimal, '.');
        } else if (raw.includes(',')) raw = raw.replace(',', '.');
        const amount = Number(raw);
        return Number.isFinite(amount) ? amount * sign : NaN;
    }

    function currencyFromText(value) {
        const text = String(value || '').toLocaleUpperCase('tr-TR');
        if (text.includes('EUR') || text.includes('€')) return 'EUR';
        if (text.includes('USD') || text.includes('$')) return 'USD';
        return 'TRY';
    }

    function formatMoney(amount, currency = 'TRY') {
        const value = Number(amount || 0);
        try {
            return new Intl.NumberFormat('tr-TR', {
                style: 'currency', currency,
                minimumFractionDigits: Number.isInteger(value) ? 0 : 2,
                maximumFractionDigits: 2
            }).format(value);
        } catch (e) {
            return `${value.toLocaleString('tr-TR')} ${currency}`;
        }
    }

    function passengerTourPrice(tour, passenger) {
        const roomPeople = String(passenger?.roomPeople || passenger?.room || '');
        const raw = tour?.roomPrices?.[roomPeople] || tour?.price || '';
        const amount = parseMoneyAmount(raw);
        return {
            amount: Number.isFinite(amount) && amount >= 0 ? amount : 0,
            currency: window.TurizmPassengerRegistration.tourCurrency(tour, state.passengerLists)
        };
    }

    function getPassengerContext(listId, passengerId) {
        const list = (state.passengerLists || []).find(item => item.id === listId);
        if (!list) return null;
        const passengerIndex = (list.passengers || []).findIndex(item => item.id === passengerId);
        if (passengerIndex < 0) return null;
        const passenger = list.passengers[passengerIndex];
        const tour = (state.tours || []).find(item => item.id === list.tourId) || null;
        return { list, passenger, passengerIndex, tour };
    }

    function passengerAccountSnapshot(context) {
        const fallback = passengerTourPrice(context.tour, context.passenger);
        const accounting = context.passenger.accounting || { payments: [] };
        const agreed = Number(accounting.agreedPrice);
        const hasAgreed = Number.isFinite(agreed) && agreed >= 0 && accounting.agreedPrice !== '';
        const isCustom = accounting.priceSource === 'custom';
        const currency = accounting.currency || fallback.currency || 'TRY';
        const payments = (Array.isArray(accounting.payments) ? accounting.payments : []).map(normalizePayment);
        const paid = payments.filter(payment => !payment.voided).reduce((sum, payment) => sum + Number(payment.amount || 0), 0);
        const agreedPrice = hasAgreed ? agreed : fallback.amount;
        return { agreedPrice, currency, payments, paid, balance: agreedPrice - paid, usesProgramPrice: !isCustom, priceSource: isCustom ? 'custom' : 'room' };
    }

    function allPassengerContexts() {
        return (state.passengerLists || []).flatMap(list => (list.passengers || []).map((passenger, passengerIndex) => ({
            list,
            passenger,
            passengerIndex,
            tour: (state.tours || []).find(item => item.id === list.tourId) || null
        })));
    }

    function passengerRoommates(context) {
        const target = context.passenger;
        const passengers = context.list.passengers || [];
        const mekke = String(target.mekkeRoomNo || target.roomNo || '').trim();
        const medine = String(target.medineRoomNo || target.roomNo || '').trim();
        let roommates = passengers.filter(item => item.id !== target.id && (
            (mekke && String(item.mekkeRoomNo || item.roomNo || '').trim() === mekke) ||
            (medine && String(item.medineRoomNo || item.roomNo || '').trim() === medine)
        ));
        if (!roommates.length) {
            const assignment = createRoomAssignments(passengers).find(room => room.occupants.some(item => item.id === target.id));
            roommates = assignment ? assignment.occupants.filter(item => item.id !== target.id) : [];
        }
        return roommates.map(item => item.name).filter(Boolean);
    }

    function createReceiptNumber() {
        const now = new Date();
        const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(now.getDate()).padStart(2, '0')}`;
        return `${currentCompany().receiptPrefix}-${date}-${now.getTime().toString(36).slice(-5).toLocaleUpperCase('tr-TR')}`;
    }

    function multiCurrencyHtml(values) {
        const order = ['USD', 'EUR', 'TRY'];
        const entries = order.filter(currency => Math.abs(Number(values[currency] || 0)) > 0.0001);
        if (!entries.length) return '<span>—</span>';
        return entries.map(currency => `<span>${escapeHtml(formatMoney(values[currency], currency))}</span>`).join('');
    }

    function renderAccountingStats() {
        const contract = { USD: 0, EUR: 0, TRY: 0 };
        const paid = { USD: 0, EUR: 0, TRY: 0 };
        const balance = { USD: 0, EUR: 0, TRY: 0 };
        let openCount = 0;
        workspacePassengerContexts().forEach(context => {
            const snapshot = passengerAccountSnapshot(context);
            contract[snapshot.currency] += snapshot.agreedPrice;
            paid[snapshot.currency] += snapshot.paid;
            balance[snapshot.currency] += snapshot.balance;
            if (snapshot.balance > 0.005) openCount += 1;
        });
        if ($('accountingStatContract')) $('accountingStatContract').innerHTML = multiCurrencyHtml(contract);
        if ($('accountingStatPaid')) $('accountingStatPaid').innerHTML = multiCurrencyHtml(paid);
        if ($('accountingStatBalance')) $('accountingStatBalance').innerHTML = multiCurrencyHtml(balance);
        if ($('accountingStatOpen')) $('accountingStatOpen').textContent = String(openCount);
        renderProgramBalances();
        paymentStatusPanel?.refresh();
    }

    function paymentStatusRows() {
        return workspacePassengerContexts().map(context => {
            const snapshot = passengerAccountSnapshot(context);
            return {
                programId: String(context.tour?.id || context.list?.tourId || context.list?.id || ''),
                programTitle: context.tour?.title || context.list?.title || 'Programsız Liste',
                programDate: context.tour?.departureDate || context.list?.date || '',
                listId: context.list.id,
                passengerId: context.passenger.id,
                name: context.passenger.name || 'İsimsiz yolcu',
                phone: context.passenger.phone || '',
                roomPeople: context.passenger.roomPeople || context.passenger.room || '',
                currency: snapshot.currency,
                agreedPrice: snapshot.agreedPrice,
                paid: snapshot.paid,
                payments: snapshot.payments
            };
        });
    }

    function setupPaymentStatusPanel() {
        if (!$('paymentStatusSection') || !window.TurizmPaymentStatus) return;
        paymentStatusPanel = window.TurizmPaymentStatus.createPanel({
            root: $('paymentStatusSection'),
            getRows: () => state && hasPermission('viewAccounting') ? paymentStatusRows() : [],
            escapeHtml,
            formatMoney,
            formatDate: formatDateDMY,
            companyName: () => currentCompany().name,
            canOpen: () => hasPermission('viewAccounting'),
            canExport: () => hasPermission('viewAccounting') && hasPermission('exportPassengerLists'),
            ExcelJS: () => window.ExcelJS,
            toast
        });
        // Veri yüklenince renderAccountingStats paneli doldurur.
        if (state) paymentStatusPanel.refresh();
    }

    let nusukPanel = null;
    let passportOverview = null;
    const NUSUK_TOUR_TYPES = ['umre', 'hac'];

    function nusukTours() {
        return (state?.tours || []).filter(tour => NUSUK_TOUR_TYPES.includes(tour.type || 'umre'))
            .sort((a, b) => String(b.departureDate || '').localeCompare(String(a.departureDate || '')));
    }

    async function nusukFileRequest(action, body, company = currentCompanyId) {
        const response = await fetch(`/api/data?action=${action}&company=${encodeURIComponent(company)}`, {
            method: 'POST', headers: authorizedHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(body)
        });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw Error(result.error || 'Vize dosyası işlemi yapılamadı.');
        return result;
    }

    // Dosya yolları firma klasörüyle başlar; ortak Nusuk'ta her istek dosyanın kendi firmasına gider.
    async function nusukFilesByCompany(action, paths) {
        const groups = new Map();
        paths.forEach(path => { const company = String(path).split('/')[0]; if (!groups.has(company)) groups.set(company, []); groups.get(company).push(path); });
        const results = await Promise.all([...groups].map(([company, items]) => nusukFileRequest(action, { paths: items }, company).catch(error => { console.warn('Vize dosyası işlemi yapılamadı.', error); return {}; })));
        return Object.assign({}, ...results.map(result => result.urls || {}));
    }

    async function nusukSharedRequest(tourId, body) {
        const url = `/api/data?action=nusuk-shared&company=${encodeURIComponent(currentCompanyId)}&tourId=${encodeURIComponent(tourId)}`;
        const response = await fetch(url, body ? { method: 'POST', headers: authorizedHeaders({ 'Content-Type': 'application/json' }), body: JSON.stringify(body) } : { headers: authorizedHeaders(), cache: 'no-store' });
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.ok) throw Error(result.error || 'Ortak Nusuk işlemi yapılamadı.');
        return result;
    }

    async function refreshAfterSharedNusuk() { await openFreshServerState(); }

    async function uploadNusukFile({ blob, company, ...meta }) {
        const info = await nusukFileRequest('nusuk-upload', meta, company || currentCompanyId);
        const cfg = await getUploadConfig();
        if (!cfg || !window.supabase) throw Error('Dosya deposuna bağlanılamadı.');
        const client = window.supabase.createClient(cfg.url, cfg.anonKey);
        const { error } = await client.storage.from(info.bucket).uploadToSignedUrl(info.path, info.token, blob, { contentType: 'image/jpeg' });
        if (error) throw error;
        return info.path;
    }

    // Nusuk değişiklikleri güncel kayıt üzerine uygulanır (muhasebe ile aynı akış).
    async function saveNusukChanges(changes) {
        if (!requirePermission('manageNusuk')) return false;
        await openFreshServerState();
        let missing = 0;
        changes.forEach(change => {
            const context = getPassengerContext(change.listId, change.passengerId);
            if (!context) { missing += 1; return; }
            context.passenger.nusuk = { ...(context.passenger.nusuk || {}), ...change.patch };
        });
        if (missing === changes.length) { toast('Yolcu kaydı bulunamadı. Verileri senkronize et.'); return false; }
        const saved = await saveData({ keepLocalAccounting: true });
        if (saved && missing) toast(`${missing} yolcu başka bir kullanıcı tarafından değiştirildiği için atlandı.`);
        return saved;
    }

    function setupNusukPanel() {
        if (!$('nusukPanel') || !window.TurizmNusuk) return;
        nusukPanel = window.TurizmNusuk.createPanel({
            root: $('nusukPanel'),
            getTours: nusukTours,
            fixedTourId: () => { const id = workspaceTourId(); return id && nusukTours().some(tour => String(tour.id) === id) ? id : ''; },
            getLists: () => state?.passengerLists || [],
            canManage: () => hasPermission('manageNusuk'),
            canExport: () => hasPermission('exportPassengerLists'),
            save: saveNusukChanges,
            uploadPrivate: uploadNusukFile,
            viewUrls: paths => nusukFilesByCompany('nusuk-view', paths),
            removePaths: paths => nusukFilesByCompany('nusuk-remove', paths),
            shared: IS_APP_MODE ? { load: tourId => nusukSharedRequest(tourId), post: (tourId, body) => nusukSharedRequest(tourId, body) } : null,
            afterSharedSave: refreshAfterSharedNusuk,
            currentCompany: () => currentCompanyId,
            companyNames: () => Object.fromEntries(Object.values(window.TurizmCompanies?.config || {}).map(company => [company.id, company.shortName || company.name])),
            confirm: message => window.askWorkspaceConfirmation ? window.askWorkspaceConfirmation(message) : Promise.resolve(window.confirm(message)),
            ExcelJS: () => window.ExcelJS,
            companyName: () => currentCompany().name,
            escapeHtml, formatDate: formatDateDMY, toast
        });
    }

    function setupPassportOverview() {
        if (!$('passportOverview') || !window.TurizmPassportOverview) return;
        passportOverview = window.TurizmPassportOverview.createPanel({
            root: $('passportOverview'),
            getContexts: () => state ? workspacePassengerContexts() : [],
            fixedTourId: workspaceTourId,
            flightDateFor: list => getListFlightDate(list),
            escapeHtml, formatDate: formatDateDMY
        });
    }

    function renderPassportOverview() {
        if (!state || !hasPermission('viewPassengers')) return;
        passportOverview?.refresh();
    }

    function renderNusuk() {
        if (!state || !hasPermission('viewPassengers')) return;
        nusukPanel?.refresh();
    }

    function currencySummary(values) {
        const entries = ['USD', 'EUR', 'TRY'].filter(currency => Math.abs(Number(values[currency] || 0)) > 0.0001);
        return entries.length ? entries.map(currency => formatMoney(values[currency], currency)).join(' / ') : '—';
    }

    function renderProgramBalances() {
        const target = $('accountingProgramBalances');
        if (!target) return;
        const groups = new Map();
        workspacePassengerContexts().forEach(context => {
            const key = context.tour?.id || context.list?.tourId || context.list?.id;
            if (!groups.has(key)) groups.set(key, {
                id: String(key), status: context.tour?.status, durationDays: context.tour?.durationDays, departureDate: context.tour?.departureDate || context.list?.date || '',
                title: context.tour?.title || context.list?.title || 'Programsız Liste',
                date: context.tour?.departureDate || context.list?.date || '',
                contract: { USD: 0, EUR: 0, TRY: 0 },
                paid: { USD: 0, EUR: 0, TRY: 0 },
                balance: { USD: 0, EUR: 0, TRY: 0 },
                passengers: 0,
                open: 0,
                debtors: []
            });
            const group = groups.get(key);
            const snapshot = passengerAccountSnapshot(context);
            group.contract[snapshot.currency] += snapshot.agreedPrice;
            group.paid[snapshot.currency] += snapshot.paid;
            group.balance[snapshot.currency] += snapshot.balance;
            group.passengers += 1;
            if (snapshot.balance > 0.005) {
                group.open += 1;
                group.debtors.push({
                    listId: context.list.id,
                    passengerId: context.passenger.id,
                    name: context.passenger.name || 'İsimsiz yolcu',
                    phone: context.passenger.phone || '',
                    roomPeople: context.passenger.roomPeople || context.passenger.room || '',
                    balance: snapshot.balance,
                    currency: snapshot.currency
                });
            }
        });
        const items = [...groups.values()].sort((a, b) => String(b.date).localeCompare(String(a.date)));
        target.innerHTML = items.length ? items.map(group => `
            <article class="program-balance-card ${group.open ? 'open' : 'paid'}">
                <header><div><h4>${escapeHtml(group.title)}</h4><small>${escapeHtml(formatDateTR(group.date) || 'Tarih belirtilmemiş')} • ${group.passengers} yolcu</small></div><span>${group.open ? `${group.open} bakiye açık` : 'Tamamı ödendi'}</span></header>
                <div class="program-balance-values"><span><small>Toplam</small><b>${escapeHtml(currencySummary(group.contract))}</b></span><span><small>Ödenen</small><b>${escapeHtml(currencySummary(group.paid))}</b></span><span><small>Kalan</small><b>${escapeHtml(currencySummary(group.balance))}</b></span></div>
                <button class="icon-btn program-payment-link" type="button" data-ps-show-program="${escapeHtml(group.id)}">Kim ödedi? İsim isim gör</button>
                ${group.debtors.length ? `<details class="program-debtor-list"><summary>${group.debtors.length} borçlu yolcuyu göster</summary><div class="program-debtor-rows">${group.debtors
                    .sort((a, b) => b.balance - a.balance)
                    .map(debtor => `<div class="program-debtor-row"><div><b>${escapeHtml(debtor.name)}</b><small>${escapeHtml(debtor.roomPeople ? `${debtor.roomPeople} kişilik oda` : 'Oda belirtilmemiş')}${debtor.phone ? ` • ${escapeHtml(debtor.phone)}` : ''}</small></div><strong>${escapeHtml(formatMoney(debtor.balance, debtor.currency))}</strong>${hasPermission('viewAccounting') ? `<button class="icon-btn" type="button" data-open-debtor="${escapeHtml(debtor.passengerId)}" data-debtor-list="${escapeHtml(debtor.listId)}" data-debtor-name="${escapeHtml(debtor.name)}">Ödeme Aç</button>` : ''}</div>`).join('')}</div></details>` : ''}
            </article>`).join('') : '<div class="empty small">Program bazında bakiye göstermek için yolcu kaydı ekleyin.</div>';
        if (workspaceUI?.isModern()) {
            const groupNodes = [...target.children];
            window.TurizmWorkspaceLists?.enhance(target, items.map((group,i)=>({...group,node:groupNodes[i]})), {size:4,label:'Bakiye programlarında ara',key:'balancePrograms'});
            items.forEach((group,i) => {
                const card = groupNodes[i];
                if (!card) return; card._debtorsBound = true;
                const rows = card.querySelector('.program-debtor-rows');
                if (rows) window.TurizmWorkspaceLists?.enhance(rows,[...rows.children].map(node=>({node,title:node.textContent})),{size:5,label:'Borçlu yolcu ara',key:'debtors-'+group.id});
            });
        }
    }

    function costRecordForTour(tourId) {
        return normalizeTourCosts(state?.tourCosts || {})[String(tourId || '')] || null;
    }

    function tourContextsForCost(tourId) {
        return allPassengerContexts().filter(context => String(context.tour?.id || context.list?.tourId || '') === String(tourId || ''));
    }

    function preferredCostCurrency(tourId, record) {
        if (record?.currency) return record.currency;
        const totals = { USD: 0, EUR: 0, TRY: 0 };
        tourContextsForCost(tourId).forEach(context => {
            const snapshot = passengerAccountSnapshot(context);
            totals[snapshot.currency] = (totals[snapshot.currency] || 0) + snapshot.agreedPrice;
        });
        const detected = Object.entries(totals).sort((a, b) => b[1] - a[1])[0];
        if (detected && detected[1] > 0) return detected[0];
        const tour = (state.tours || []).find(item => String(item.id) === String(tourId));
        return window.TurizmPassengerRegistration.tourCurrency(tour, state.passengerLists);
    }

    function collectCostValues() {
        const values = {};
        document.querySelectorAll('[data-cost-field]').forEach(input => {
            const amount = Number(input.value);
            values[input.dataset.costField] = Number.isFinite(amount) && amount >= 0 ? amount : 0;
        });
        document.querySelectorAll('[data-cost-paid-field]').forEach(input => {
            const amount = Number(input.value);
            values[`${input.dataset.costPaidField}Paid`] = Number.isFinite(amount) && amount >= 0 ? amount : 0;
        });
        return values;
    }

    function calculateTourCostSummary(tourId, currency, costs) {
        const totals = { contract: 0, paid: 0, balance: 0, passengers: 0, matchingPassengers: 0, expenses: 0, expensePayments: 0, expenseBalance: 0, otherCurrencies: {} };
        tourContextsForCost(tourId).forEach(context => {
            const snapshot = passengerAccountSnapshot(context);
            totals.passengers += 1;
            if (snapshot.currency !== currency) {
                if (!totals.otherCurrencies[snapshot.currency]) totals.otherCurrencies[snapshot.currency] = { contract: 0, paid: 0, passengers: 0 };
                totals.otherCurrencies[snapshot.currency].contract += snapshot.agreedPrice;
                totals.otherCurrencies[snapshot.currency].paid += snapshot.paid;
                totals.otherCurrencies[snapshot.currency].passengers += 1;
                return;
            }
            totals.matchingPassengers += 1;
            totals.contract += snapshot.agreedPrice;
            totals.paid += snapshot.paid;
            totals.balance += snapshot.balance;
        });
        totals.expenses = TOUR_COST_FIELDS.reduce((sum, field) => sum + Number(costs?.[field] || 0), 0);
        totals.expensePayments = TOUR_COST_FIELDS.reduce((sum, field) => sum + Number(costs?.[`${field}Paid`] || 0), 0);
        totals.expenseBalance = totals.expenses - totals.expensePayments;
        totals.projectedProfit = totals.contract - totals.expenses;
        totals.cashPosition = totals.paid - totals.expensePayments;
        return totals;
    }

    function setCostMoney(id, amount, currency, profitStyle = false) {
        const element = $(id);
        if (!element) return;
        element.textContent = formatMoney(amount, currency);
        if (profitStyle) {
            element.classList.toggle('negative', Number(amount) < -0.005);
            element.classList.toggle('positive', Number(amount) >= -0.005);
        }
    }

    function renderCostCalculation() {
        if (!IS_APP_MODE || !$('costTourSelect')) return;
        const tourId = $('costTourSelect').value;
        const currency = $('costCurrency')?.value || 'USD';
        if (!tourId) return;
        const costs = collectCostValues();
        const summary = calculateTourCostSummary(tourId, currency, costs);
        setCostMoney('costContractTotal', summary.contract, currency);
        setCostMoney('costPaidTotal', summary.paid, currency);
        setCostMoney('costExpenseTotal', summary.expenses, currency);
        setCostMoney('costExpensePaidTotal', summary.expensePayments, currency);
        setCostMoney('costExpenseBalance', summary.expenseBalance, currency, true);
        setCostMoney('costProjectedProfit', summary.projectedProfit, currency, true);
        setCostMoney('costCashPosition', summary.cashPosition, currency, true);
        setCostMoney('costNetProfitBottom', summary.projectedProfit, currency, true);
        if ($('costExpenseBalanceLabel')) $('costExpenseBalanceLabel').textContent = summary.expenseBalance < -0.005 ? 'Giderlere fazla ödeme yapılmış' : 'Gider toplamı − ödenen';
        TOUR_COST_FIELDS.forEach(field => {
            const remainingElement = document.querySelector(`[data-cost-remaining-field="${field}"]`);
            if (!remainingElement) return;
            const remaining = Number(costs[field] || 0) - Number(costs[`${field}Paid`] || 0);
            remainingElement.textContent = remaining < -0.005
                ? `Fazla Ödeme: ${formatMoney(Math.abs(remaining), currency)}`
                : `Kalan Ödenecek: ${formatMoney(remaining, currency)}`;
            remainingElement.classList.toggle('credit', remaining < -0.005);
        });
        if ($('costPassengerCount')) $('costPassengerCount').textContent = `${summary.passengers} yolcu${summary.matchingPassengers !== summary.passengers ? ` • ${summary.matchingPassengers} ${currency} hesabında` : ''}`;
        if ($('costReceivableTotal')) $('costReceivableTotal').textContent = `Kalan alacak: ${formatMoney(summary.balance, currency)}`;
        if ($('costCurrencyBadge')) $('costCurrencyBadge').textContent = currency;
        const otherEntries = Object.entries(summary.otherCurrencies);
        if ($('costCurrencyWarning')) {
            $('costCurrencyWarning').hidden = otherEntries.length === 0;
            $('costCurrencyWarning').textContent = otherEntries.length
                ? `Bu turda ayrıca ${otherEntries.map(([code, item]) => `${item.passengers} yolcu için ${formatMoney(item.contract, code)}`).join(' ve ')} sözleşme bulunuyor. Para birimleri birbirine çevrilmeden ayrı tutulur.`
                : '';
        }
    }

    function loadSelectedTourCosts() {
        const tourId = $('costTourSelect')?.value || '';
        selectedCostTourId = tourId;
        const hasTour = Boolean(tourId);
        if ($('costEmptyState')) $('costEmptyState').hidden = hasTour;
        if ($('costWorkspace')) $('costWorkspace').hidden = !hasTour;
        if (!hasTour) return;
        const record = costRecordForTour(tourId) || {};
        const currency = preferredCostCurrency(tourId, record);
        if ($('costCurrency')) $('costCurrency').value = currency;
        TOUR_COST_FIELDS.forEach(field => {
            const input = document.querySelector(`[data-cost-field="${field}"]`);
            if (input) input.value = Number(record[field] || 0) > 0 ? String(record[field]) : '';
            const paidInput = document.querySelector(`[data-cost-paid-field="${field}"]`);
            if (paidInput) paidInput.value = Number(record[`${field}Paid`] || 0) > 0 ? String(record[`${field}Paid`]) : '';
        });
        if ($('costAuditText')) {
            const updatedAt = record.updatedAt ? new Date(record.updatedAt) : null;
            const validDate = updatedAt && !Number.isNaN(updatedAt.getTime());
            $('costAuditText').textContent = record.updatedAt
                ? `Son kayıt: ${validDate ? updatedAt.toLocaleString('tr-TR') : record.updatedAt} • ${actorName(record.updatedBy, 'Eski kayıt')}`
                : 'Henüz maliyet kaydı yok.';
        }
        renderCostCalculation();
        workspaceUI?.checkpoint('tab-costs');
    }

    function renderCostAccounting() {
        if (!IS_APP_MODE || !$('costTourSelect') || !state) return;
        const select = $('costTourSelect');
        const tours = [...(state.tours || [])].sort((a, b) => String(b.departureDate || '').localeCompare(String(a.departureDate || '')));
        select.innerHTML = '<option value="">Tur seçin</option>' + tours.map(tour => `<option value="${escapeHtml(tour.id)}" data-search-date="${escapeHtml(tour.departureDate||'')}">${escapeHtml(tour.title || 'İsimsiz tur')} • ${escapeHtml(formatDateTR(tour.departureDate) || 'Tarih yok')}</option>`).join('');
        const availableIds = new Set(tours.map(tour => String(tour.id)));
        if (!availableIds.has(String(selectedCostTourId))) {
            const withPassengers = tours.find(tour => tourContextsForCost(tour.id).length > 0);
            selectedCostTourId = String(withPassengers?.id || tours[0]?.id || '');
        }
        select.value = selectedCostTourId;
        loadSelectedTourCosts();
    }

    async function saveTourCosts(event) {
        event?.preventDefault();
        if (!requirePermission('manageCosts')) return;
        const tourId = $('costTourSelect')?.value || '';
        if (!tourId) { toast('Önce bir tur seç.'); return; }
        const currency = $('costCurrency')?.value || 'USD';
        state.tourCosts = normalizeTourCosts(state.tourCosts || {});
        state.tourCosts[tourId] = {
            ...collectCostValues(),
            currency,
            updatedAt: new Date().toISOString(),
            updatedBy: currentActor()
        };
        if (!await saveData()) return;
        renderCostAccounting();
        toast('Tur maliyetleri ve net kâr hesabı kaydedildi.');
    }

    function accountingPaymentHistoryHtml(context, snapshot) {
        if (!snapshot.payments.length) return '<div class="empty small">Henüz ödeme kaydı yok.</div>';
        const rows = [...snapshot.payments].reverse().map(payment => `
            <tr class="${payment.voided ? 'payment-voided' : ''}">
                <td><b>${escapeHtml(payment.receiptNo)}</b>${payment.voided ? '<small>İPTAL EDİLDİ</small>' : ''}</td>
                <td>${escapeHtml(formatDateDMY(payment.paidAt))}</td>
                <td>${escapeHtml(formatMoney(payment.amount, snapshot.currency))}</td>
                <td>${escapeHtml(payment.method || '-')}</td>
                ${IS_APP_MODE ? `<td>${escapeHtml(actorName(payment.receivedBy, 'Eski kayıt'))}</td>` : ''}
                <td>${escapeHtml(payment.note || '-')}</td>
                <td class="payment-actions">${hasPermission('printReceipts') ? `<button class="icon-btn" type="button" data-print-receipt="${escapeHtml(payment.id)}">Makbuz</button>` : ''}${!payment.voided && hasPermission('sendReceiptWhatsApp') ? `<button class="icon-btn whatsapp-action" type="button" data-send-receipt-whatsapp="${escapeHtml(payment.id)}">WhatsApp PDF</button>` : ''}${payment.voided || !hasPermission('voidPayments') ? '' : `<button class="icon-btn danger" type="button" data-void-payment="${escapeHtml(payment.id)}">İptal</button>`}${!hasPermission('printReceipts') && !hasPermission('sendReceiptWhatsApp') && (payment.voided || !hasPermission('voidPayments')) ? '—' : ''}</td>
            </tr>`).join('');
        return `<div class="accounting-payment-table"><table><thead><tr><th>Makbuz No</th><th>Tarih</th><th>Tutar</th><th>Yöntem</th>${IS_APP_MODE ? '<th>Tahsilatı Alan</th>' : ''}<th>Not</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>`;
    }

    function accountingProgramType(context) {
        const explicit = String(context.tour?.type || '').toLowerCase();
        if (explicit === 'hac') return 'Hac';
        if (explicit === 'umre') return 'Umre';
        if (explicit === 'yurtici') return 'Kültür Turu';
        const title = normalizeSearchText(`${context.list?.title || ''} ${context.tour?.title || ''}`);
        if (title.includes('hac')) return 'Hac';
        if (title.includes('umre')) return 'Umre';
        return 'Kültür Turu';
    }

    function accountingResultCard(context) {
        const { list, passenger, tour } = context;
        const snapshot = passengerAccountSnapshot(context);
        const roommates = passengerRoommates(context);
        const roomPeople = String(passenger.roomPeople || passenger.room || '');
        const mekkeRoom = passenger.mekkeRoomNo || passenger.roomNo || '';
        const medineRoom = passenger.medineRoomNo || passenger.roomNo || '';
        const balanceClass = snapshot.balance > 0.005 ? 'open' : snapshot.balance < -0.005 ? 'credit' : 'paid';
        const balanceLabel = snapshot.balance > 0.005 ? 'Kalan' : snapshot.balance < -0.005 ? 'Fazla Ödeme' : 'Ödendi';
        const auditHtml = IS_APP_MODE ? `<div class="accounting-audit-line"><span>Kaydı yapan: <b>${escapeHtml(actorName(passenger.createdBy || list.createdBy, 'Eski kayıt'))}</b></span>${snapshot.payments.length ? `<span>Son tahsilat: <b>${escapeHtml(actorName(snapshot.payments[snapshot.payments.length - 1].receivedBy, 'Eski kayıt'))}</b></span>` : ''}</div>` : '';
        const priceEditorTitle = IS_APP_MODE ? 'Kişiye Özel Anlaşma / İndirimli Fiyat' : 'Program Ücreti';
        const priceSaveLabel = IS_APP_MODE ? 'Özel Fiyatı Kaydet' : 'Fiyatı Kaydet';
        const priceResetButton = IS_APP_MODE ? '<button class="icon-btn" type="button" data-reset-account-price>Oda Fiyatına Dön</button>' : '';
        const priceHelp = IS_APP_MODE ? 'İndirim yapacaksan bu yolcuya özel toplam fiyatı yaz. “Oda Fiyatına Dön” seçeneği programdaki oda fiyatını yeniden uygular.' : 'Oda fiyatından farklı anlaşma varsa burada değiştirebilirsin.';
        const canManagePrice = hasPermission('managePrices');
        const canRecordPayment = hasPermission('recordPayments');
        const accountingEditorTitle = canManagePrice || canRecordPayment ? 'Fiyat ve ödeme işlemleri' : 'Ödeme geçmişi';
        const priceEditorHtml = canManagePrice ? `<div class="accounting-form-block"><h4>${priceEditorTitle}</h4><div class="inline-money-form"><input class="account-agreed-price" type="number" min="0" step="0.01" value="${escapeHtml(snapshot.agreedPrice)}" aria-label="Program ücreti"><select class="account-currency" aria-label="Para birimi">${['USD', 'EUR', 'TRY'].map(currency => `<option value="${currency}" ${currency === snapshot.currency ? 'selected' : ''}>${currency}</option>`).join('')}</select><div class="account-price-actions"><button class="btn btn-outline dark" type="button" data-save-account-price>${priceSaveLabel}</button>${priceResetButton}</div></div><small>${priceHelp}</small></div>` : '';
        const paymentEditorHtml = canRecordPayment ? `<div class="accounting-form-block payment-form"><h4>Yeni Ödeme Ekle</h4><div class="payment-fields"><label>Tutar<input class="payment-amount" type="number" min="0.01" step="0.01" placeholder="200"></label><label>Tarih<input class="payment-date" type="date" value="${todayIso()}"></label><label>Ödeme Yöntemi<select class="payment-method"><option>Nakit</option><option>Havale / EFT</option><option>Kredi Kartı</option><option>Diğer</option></select></label><label>Not<input class="payment-note" placeholder="Kapora, ikinci ödeme..."></label></div><button class="btn btn-gold" type="button" data-add-payment>${hasPermission('printReceipts') ? 'Ödemeyi Kaydet ve Makbuz Yazdır' : 'Ödemeyi Kaydet'}</button></div>` : '';
        const welcomeMessageHtml = IS_APP_MODE && hasPermission('sendWelcomeWhatsApp') ? `<button class="icon-btn whatsapp-action" type="button" data-send-welcome-whatsapp>WhatsApp Kayıt Mesajı</button>` : '';
        return `<article class="accounting-card" data-account-card data-list-id="${escapeHtml(list.id)}" data-passenger-id="${escapeHtml(passenger.id)}">
            <header class="accounting-card-head">
                <div><span class="accounting-tour-type">${escapeHtml(accountingProgramType(context))}</span><h3>${escapeHtml(passenger.name || 'İsimsiz yolcu')}</h3><p>${escapeHtml(tour?.title || list.title || 'Program')} • ${escapeHtml(formatDateTR(tour?.departureDate || list.date) || 'Tarih yok')}</p>${auditHtml}</div>
                <div class="accounting-balance ${balanceClass}"><small>${balanceLabel}</small><strong>${escapeHtml(formatMoney(Math.abs(snapshot.balance), snapshot.currency))}</strong></div>
            </header>
            <div class="passenger-facts">
                <span><small>Oda Tipi</small><b>${escapeHtml(roomPeople ? `${roomPeople} Kişilik` : 'Belirtilmemiş')}</b></span>
                <span><small>Mekke Oda</small><b>${escapeHtml(mekkeRoom || '—')}</b></span>
                <span><small>Medine Oda</small><b>${escapeHtml(medineRoom || '—')}</b></span>
                <span><small>Telefon</small><b>${escapeHtml(passenger.phone || '—')}</b></span>
                <span class="roommates"><small>Oda Arkadaşları</small><b>${escapeHtml(roommates.length ? roommates.join(', ') : 'Henüz belirlenmemiş')}</b></span>
            </div>
            <div class="accounting-totals">
                <span><small>Program Ücreti</small><strong>${escapeHtml(formatMoney(snapshot.agreedPrice, snapshot.currency))}</strong>${snapshot.usesProgramPrice ? '<em>Oda fiyatından otomatik</em>' : '<em>Özel fiyat</em>'}</span>
                <span><small>Toplam Ödeme</small><strong>${escapeHtml(formatMoney(snapshot.paid, snapshot.currency))}</strong></span>
                <span><small>Kalan Bakiye</small><strong>${escapeHtml(formatMoney(snapshot.balance, snapshot.currency))}</strong></span>
            </div>
            ${welcomeMessageHtml ? `<div class="accounting-audit-line">${welcomeMessageHtml}</div>` : ''}
            <details class="accounting-editor" ${accountingSearchQuery ? 'open' : ''}>
                <summary>${accountingEditorTitle}</summary>
                ${priceEditorHtml || paymentEditorHtml ? `<div class="accounting-editor-grid">${priceEditorHtml}${paymentEditorHtml}</div>` : ''}
                <div class="payment-history"><h4>Ödeme Geçmişi</h4>${accountingPaymentHistoryHtml(context, snapshot)}</div>
            </details>
        </article>`;
    }

    function renderAccounting(query = accountingSearchQuery) {
        const results = $('accountingSearchResults');
        if (!results) return;
        window.TurizmWorkspaceLists?.clear(results);
        // Kullanıcı ad ile soyad arasına boşluk yazarken değeri kırpma; aksi halde
        // her tuşta yeniden çizim son boşluğu siler ve ikinci kelime yazılamaz.
        accountingSearchQuery = String(query || '');
        if ($('accountingSearch') && $('accountingSearch').value !== accountingSearchQuery) $('accountingSearch').value = accountingSearchQuery;
        if ($('globalPassengerSearch') && $('globalPassengerSearch').value !== accountingSearchQuery) $('globalPassengerSearch').value = accountingSearchQuery;
        renderAccountingStats();
        const scopeDescription = document.querySelector('#tab-accounting .accounting-hero p');
        if (scopeDescription) scopeDescription.textContent = workspaceTourId()
            ? 'Seçili turun yolcularını ve kalan bakiyelerini görüntüleyin; tahsilat ekleyin ve makbuz hazırlayın.'
            : 'Ad veya soyadla bütün Hac, Umre ve kültür turu programlarında ara; kalan bakiyeyi gör, ödeme ekle ve logolu makbuz yazdır.';
        const normalizedQuery = normalizeSearchText(accountingSearchQuery);
        if (normalizedQuery.length < 2 && !workspaceTourId()) {
            results.innerHTML = '<div class="empty accounting-empty">Aramak için yolcunun adından veya soyadından en az 2 harf yazın.</div>';
            workspaceUI?.checkpoint('tab-accounting');
            return;
        }
        const matches = workspacePassengerContexts().filter(context => {
            const searchable = [context.passenger.name, context.passenger.tc, context.passenger.passportNo, context.passenger.phone, context.tour?.title, context.list.title].map(normalizeSearchText).join(' ');
            return searchable.includes(normalizedQuery);
        });
        results.innerHTML = matches.length
            ? `<div class="accounting-result-count"><b>${matches.length}</b> kayıt bulundu</div>${matches.map(accountingResultCard).join('')}`
            : `<div class="empty accounting-empty">${workspaceTourId() ? 'Bu turda aramanıza uygun yolcu kaydı yok.' : `<b>“${escapeHtml(accountingSearchQuery)}”</b> için yolcu bulunamadı.`}</div>`;
        window.TurizmWorkspaceLists?.enhance(results,[...results.querySelectorAll('[data-account-card]')].map(node=>({node,title:node.querySelector('h3')?.textContent})),{size:5,search:false,reset:true,label:'Yolcu sonuç sayfaları',key:'accountResults'});
        workspaceUI?.checkpoint('tab-accounting');
    }

    async function latestAccountingContext(listId, passengerId) {
        await openFreshServerState();
        return getPassengerContext(listId, passengerId);
    }

    // İşlemden önce güncel sunucu kaydını açar ama bu cihazda bekleyen değişiklikleri asla ezmez:
    // önce onlar gönderilir (birleştirilir); internet yoksa işlem cihazdaki kayıt üzerinden yapılır.
    async function openFreshServerState() {
        if (state?._meta?.pendingSync) { await requestSync(); if (state?._meta?.pendingSync) return false; }
        const remote = await fetchRemoteData({ admin: true });
        if (!remote || state?._meta?.pendingSync) return false;
        state = mergeDefaults(remote);
        await rememberServerBase(state);
        await reapplyPaymentOutbox();
        await cacheDataLocally(state);
        return true;
    }

    async function savePassengerAccountPrice(card) {
        if (!requirePermission('managePrices')) return;
        const listId = card.dataset.listId;
        const passengerId = card.dataset.passengerId;
        const amount = Number(card.querySelector('.account-agreed-price')?.value);
        const currency = card.querySelector('.account-currency')?.value || 'TRY';
        if (!Number.isFinite(amount) || amount < 0) { toast('Geçerli bir program ücreti yaz.'); return; }
        const context = await latestAccountingContext(listId, passengerId);
        if (!context) { toast('Yolcu kaydı başka bir kullanıcı tarafından değiştirilmiş. Verileri senkronize et.'); return; }
        context.passenger.accounting = { ...(context.passenger.accounting || {}), agreedPrice: amount, currency, priceSource: 'custom', payments: context.passenger.accounting?.payments || [] };
        const saved = await saveData({ keepLocalAccounting: true });
        if (!saved) return;
        renderAccounting(accountingSearchQuery);
        toast('Yolcu program ücreti kaydedildi.');
    }

    async function resetPassengerAccountPrice(card) {
        if (!requirePermission('managePrices')) return;
        const context = await latestAccountingContext(card.dataset.listId, card.dataset.passengerId);
        if (!context) { toast('Yolcu kaydı bulunamadı.'); return; }
        const fallback = passengerTourPrice(context.tour, context.passenger);
        context.passenger.accounting = {
            ...(context.passenger.accounting || {}),
            agreedPrice: fallback.amount,
            currency: fallback.currency,
            priceSource: 'room',
            payments: context.passenger.accounting?.payments || []
        };
        if (!await saveData({ keepLocalAccounting: true })) return;
        renderAccounting(accountingSearchQuery);
        toast('Programdaki oda fiyatı yeniden uygulandı.');
    }

    async function addPassengerPayment(card) {
        if (!requirePermission('recordPayments')) return;
        const listId = card.dataset.listId;
        const passengerId = card.dataset.passengerId;
        const currentContext = getPassengerContext(listId, passengerId);
        if (!currentContext) return;
        const amount = Number(card.querySelector('.payment-amount')?.value);
        const paidAt = card.querySelector('.payment-date')?.value || todayIso();
        const method = card.querySelector('.payment-method')?.value || 'Nakit';
        const note = card.querySelector('.payment-note')?.value.trim() || '';
        const selectedCurrency = card.querySelector('.account-currency')?.value || 'TRY';
        if (!Number.isFinite(amount) || amount <= 0) { toast('Ödeme tutarı 0’dan büyük olmalı.'); return; }
        const currentSnapshot = passengerAccountSnapshot(currentContext);
        if (!currentSnapshot.agreedPrice) { toast('Önce yolcunun program ücretini kaydet.'); return; }
        const receiptWindow = hasPermission('printReceipts') && !useInlineReceiptPreview() ? window.open('', '_blank') : null;
        const context = await latestAccountingContext(listId, passengerId);
        if (!context) { if (receiptWindow) receiptWindow.close(); toast('Yolcu kaydı başka bir kullanıcı tarafından değiştirilmiş. Verileri senkronize et.'); return; }
        const snapshot = passengerAccountSnapshot(context);
        if (!snapshot.agreedPrice) { if (receiptWindow) receiptWindow.close(); toast('Önce yolcunun program ücretini kaydet.'); return; }
        const payment = normalizePayment({ id: uid('pay_'), receiptNo: createReceiptNumber(), amount, paidAt, method, note, receivedBy: currentActor(), createdAt: new Date().toISOString() });
        context.passenger.accounting = {
            agreedPrice: snapshot.agreedPrice,
            currency: selectedCurrency || snapshot.currency,
            priceSource: snapshot.priceSource,
            payments: [...snapshot.payments, payment]
        };
        await queuePaymentOps([{ kind: 'add', listId: context.list.id, passengerId: context.passenger.id, payment: clone(payment), currency: context.passenger.accounting.currency, agreedPrice: snapshot.agreedPrice, priceSource: snapshot.priceSource }]);
        const saved = await saveData({ keepLocalAccounting: true });
        if (!saved) { if (receiptWindow) receiptWindow.close(); renderAccounting(accountingSearchQuery); toast('Makbuz bu cihazda saklandı; sunucuya ulaşılınca ya da Senkronize Et ile otomatik kaydedilecek.'); return; }
        renderAccounting();
        if (hasPermission('printReceipts')) {
            const opened = printPaymentReceipt(context.list.id, context.passenger.id, payment.id, receiptWindow);
            toast(opened ? 'Ödeme kaydedildi; makbuz yazdırmaya hazır.' : 'Ödeme kaydedildi; makbuz dosyası indirildi.');
        } else toast('Ödeme kaydedildi.');
        if (hasPermission('sendReceiptWhatsApp')) await sendWhatsAppReceipt(context.list.id, context.passenger.id, payment.id);
    }

    async function voidPassengerPayment(card, paymentId) {
        if (!requirePermission('voidPayments')) return;
        const listId = card.dataset.listId;
        const passengerId = card.dataset.passengerId;
        const currentContext = getPassengerContext(listId, passengerId);
        const currentPayment = currentContext?.passenger.accounting?.payments?.find(item => item.id === paymentId);
        if (!currentPayment || currentPayment.voided) return;
        if (!await askAppConfirmation(`${currentPayment.receiptNo} numaralı ${formatMoney(currentPayment.amount, currentContext.passenger.accounting.currency)} ödeme kaydı iptal edilsin mi? Kayıt denetim için geçmişte görünmeye devam eder.`)) return;
        const context = await latestAccountingContext(listId, passengerId);
        const payment = context?.passenger.accounting?.payments?.find(item => item.id === paymentId);
        if (!payment || payment.voided) { renderAccounting(); toast('Bu ödeme kaydı başka bir kullanıcı tarafından zaten değiştirilmiş.'); return; }
        payment.voided = true;
        payment.voidedAt = new Date().toISOString();
        payment.voidedBy = currentActor();
        await queuePaymentOps([{ kind: 'void', listId: context.list.id, passengerId: context.passenger.id, payment: { id: payment.id }, voidedAt: payment.voidedAt, voidedBy: clone(payment.voidedBy) }]);
        const saved = await saveData({ keepLocalAccounting: true });
        if (!saved) return;
        renderAccounting();
        toast('Ödeme kaydı iptal edildi.');
    }

    function useInlineReceiptPreview() {
        return IS_APP_MODE && (IS_MOBILE_APP || matchMedia('(max-width:760px)').matches) && typeof window.showReceiptPreview === 'function';
    }

    function printPaymentReceipt(listId, passengerId, paymentId, targetWindow) {
        if (!requirePermission('printReceipts')) { if (targetWindow) targetWindow.close(); return false; }
        const context = getPassengerContext(listId, passengerId);
        if (!context) { if (targetWindow) targetWindow.close(); return false; }
        const snapshot = passengerAccountSnapshot(context);
        const payment = snapshot.payments.find(item => item.id === paymentId);
        if (!payment) { if (targetWindow) targetWindow.close(); return false; }
        const settings = state.settings || {};
        const roomPeople = context.passenger.roomPeople || context.passenger.room || '';
        const programDate = context.tour?.departureDate || context.list.date || '';
        const company = currentCompany();
        const logoUrl = companyLogoUrl();
        const receiptLogoStyle = IS_APP_MODE
            ? (company.id !== 'hazeyn'
                ? 'width:66mm;height:24mm;object-fit:contain;object-position:left center;background:transparent;border:0;border-radius:0;padding:0'
                : 'width:58mm;height:21mm;object-fit:contain;object-position:left center;background:transparent;border:0;border-radius:0;padding:0')
            : 'width:52mm;height:20mm;object-fit:contain;background:#111;border-radius:4px;padding:3mm';
        const receiptAuditDetails = IS_APP_MODE
            ? `<div class="detail"><small>Kaydı Yapan</small><b>${escapeHtml(actorName(context.passenger.createdBy || context.list.createdBy, 'Eski kayıt'))}</b></div><div class="detail"><small>Tahsilatı Alan</small><b>${escapeHtml(actorName(payment.receivedBy, 'Eski kayıt'))}</b></div>`
            : '';
        const receiptHtml = `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${escapeHtml(payment.receiptNo)} Tahsilat Makbuzu</title><style>
            @page{size:A4 portrait;margin:15mm}*{box-sizing:border-box}body{margin:0;background:#eee;color:#17130d;font-family:Arial,sans-serif}.receipt{width:180mm;min-height:125mm;margin:12mm auto;background:#fff;border:2px solid #1b1812;padding:12mm;position:relative}.head{display:flex;align-items:center;justify-content:space-between;gap:20px;border-bottom:3px solid #b8892d;padding-bottom:9mm}.head img{${receiptLogoStyle}}.title{text-align:right}.title h1{margin:0;font-size:25px}.title p{margin:5px 0 0;color:#756342;font-weight:bold}.receipt-no{display:grid;grid-template-columns:1fr 1fr;gap:8mm;margin:8mm 0}.box{border:1px solid #b8aa91;padding:4mm;border-radius:3px}.box small,.detail small{display:block;color:#756342;font-size:11px;text-transform:uppercase;font-weight:bold;margin-bottom:2mm}.box b{font-size:17px}.details{display:grid;grid-template-columns:1fr 1fr;gap:0;border:1px solid #b8aa91}.detail{padding:4mm;border-bottom:1px solid #d6cdbd}.detail:nth-child(odd){border-right:1px solid #d6cdbd}.detail:nth-last-child(-n+2){border-bottom:0}.amount{margin:8mm 0;border:2px solid #b8892d;background:#fff9ec;padding:6mm;display:flex;align-items:center;justify-content:space-between}.amount span{font-size:16px;font-weight:bold}.amount strong{font-size:29px}.note{min-height:16mm;border-bottom:1px solid #b8aa91;padding:3mm 0}.signatures{display:grid;grid-template-columns:1fr 1fr;gap:20mm;margin-top:11mm;text-align:center}.signature{border-top:1px solid #222;padding-top:3mm;font-weight:bold}.footer{position:static;margin-top:10mm;padding-top:3mm;border-top:1px solid #d6cdbd;text-align:center;color:#756342;font-size:9px;line-height:1.5;overflow-wrap:anywhere}.void{position:absolute;inset:42% 15%;transform:rotate(-12deg);border:6px solid #b40000;color:#b40000;font-size:48px;font-weight:bold;text-align:center;padding:8px;opacity:.75}@media print{body{background:#fff}.receipt{margin:0;box-shadow:none}}
        </style></head><body><main class="receipt"><div class="head"><img src="${escapeHtml(logoUrl)}" alt="${escapeHtml(company.name)}"><div class="title"><h1>TAHSİLAT MAKBUZU</h1><p>PAYMENT RECEIPT</p></div></div><div class="receipt-no"><div class="box"><small>Makbuz No</small><b>${escapeHtml(payment.receiptNo)}</b></div><div class="box"><small>Ödeme Tarihi</small><b>${escapeHtml(formatDateDMY(payment.paidAt))}</b></div></div><div class="details"><div class="detail"><small>Yolcu</small><b>${escapeHtml(context.passenger.name)}</b></div><div class="detail"><small>Program</small><b>${escapeHtml(context.tour?.title || context.list.title || '-')}</b></div><div class="detail"><small>Program Tarihi</small><b>${escapeHtml(formatDateTR(programDate) || '-')}</b></div><div class="detail"><small>Oda Tipi</small><b>${escapeHtml(roomPeople ? `${roomPeople} Kişilik Oda` : '-')}</b></div><div class="detail"><small>Ödeme Yöntemi</small><b>${escapeHtml(payment.method || '-')}</b></div><div class="detail"><small>Kalan Bakiye</small><b>${escapeHtml(formatMoney(snapshot.balance, snapshot.currency))}</b></div>${receiptAuditDetails}</div><div class="amount"><span>Tahsil Edilen Tutar</span><strong>${escapeHtml(formatMoney(payment.amount, snapshot.currency))}</strong></div><div class="note"><b>Açıklama:</b> ${escapeHtml(payment.note || 'Program ödemesi')}</div><div class="signatures"><div class="signature">Ödeyen / Yolcu İmzası</div><div class="signature">Kaşe / Yetkili İmza</div></div><div class="footer">${escapeHtml(settings.brand || company.name)} • ${escapeHtml(settings.phone || '')} • ${escapeHtml(settings.address || '')}</div>${payment.voided ? '<div class="void">İPTAL</div>' : ''}</main><script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script></body></html>`;
        if (useInlineReceiptPreview()) {
            if (targetWindow) targetWindow.close();
            return window.showReceiptPreview(receiptHtml.replace(/<script>window.onload=[\s\S]*?<\/script>/, ''));
        }
        const receiptWindow = targetWindow || window.open('', '_blank');
        if (!receiptWindow) {
            const blob = new Blob([receiptHtml], { type: 'text/html;charset=utf-8' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = `${payment.receiptNo}-tahsilat-makbuzu.html`;
            link.click();
            setTimeout(() => URL.revokeObjectURL(link.href), 1000);
            return false;
        }
        receiptWindow.document.open();
        receiptWindow.document.write(receiptHtml);
        receiptWindow.document.close();
        return true;
    }

    async function refreshAdminFromServer() {
        if (workspaceUI && !workspaceUI.canLeave()) return;
        // Bu cihazda bekleyen değişiklikler önce gönderilir (sunucudakilerle birleştirilir), sonra güncel kayıt açılır.
        if (IS_APP_MODE && state?._meta?.pendingSync) {
            await requestSync();
            if (state?._meta?.pendingSync) { toast('Sunucuya ulaşılamadı. Değişiklikleriniz bu cihazda kayıtlı; bağlantı gelince kendiliğinden gönderilecek.'); return; }
        }
        const loaded = await loadAuthenticatedAdminData();
        if (!loaded) { toast('Merkezi veriye ulaşılamadı. İnternet bağlantısını kontrol et.'); return; }
        renderAdmin();
        renderAccounting(accountingSearchQuery);
        toast('Tüm bilgisayarlardaki güncel veriler alındı.');
    }

    async function refreshIdleAdminData() {
        const busy=()=>!IS_APP_MODE||!adminLoggedIn||document.hidden||saveData.pending||saveTour.pending||state?._meta?.pendingSync||workspaceUI?.hasChanges()||busWorkspace?.isDirty()||document.querySelector('dialog[open]')||document.querySelector('.admin-panel.active:not(#tab-dashboard)');
        if(refreshIdleAdminData.pending||busy())return;
        refreshIdleAdminData.pending=true;
        const company=currentCompanyId,previous=clone(state);
        try{
            const remote=await fetchRemoteData({admin:true});
            if(!remote||company!==currentCompanyId||busy()||!window.TurizmStateSync.equal(previous,state))return;
            if(remote._meta?.serverRevision===state._meta?.serverRevision)return;
            state=mergeDefaults(remote);await rememberServerBase(state);await reapplyPaymentOutbox();await cacheDataLocally(state);
            renderAdmin();void flushPaymentOutbox();
        }finally{refreshIdleAdminData.pending=false;}
    }

    function safeFileName(value) {
        return String(value || 'oda-listesi').toLocaleLowerCase('tr-TR').replace(/[^a-z0-9çğıöşü]+/gi, '-').replace(/^-+|-+$/g, '');
    }

    async function exportRoomingExcel(id) {
        if (!requirePermission('exportPassengerLists')) return;
        const list = state.passengerLists.find(item => item.id === id);
        if (!list) return;
        if (!window.ExcelJS) {
            toast('Excel hazırlama bileşeni yüklenemedi. Sayfayı yenileyip tekrar deneyin.');
            return;
        }

        const tour = state.tours.find(item => item.id === list.tourId) || {};
        const rooms = createRoomAssignments(passengersForList(list));
        const includeRelationships = includeRoomingRelationships(list.id);
        const lastColumn = includeRelationships ? 'I' : 'H';
        const workbook = new window.ExcelJS.Workbook();
        workbook.creator = currentCompany().name;
        workbook.created = new Date();

        const sheet = workbook.addWorksheet('Oda Yerleşimi', {
            views: [{ showGridLines: false, state: 'frozen', ySplit: 2 }]
        });
        sheet.pageSetup = {
            orientation: 'landscape',
            fitToPage: true,
            fitToWidth: 1,
            fitToHeight: 0,
            paperSize: 9,
            margins: { left: 0.25, right: 0.25, top: 0.4, bottom: 0.4, header: 0.15, footer: 0.15 }
        };
        const rawTitle = String(list.title || tour.title || 'TUR').trim();
        const shortTitle = rawTitle.replace(/\s+\d+\s+Günlük.*$/iu, '').trim() || rawTitle;
        const title = `${shortTitle} ODALAMA YERLEŞKESİ`;
        sheet.getCell('A1').value = currentCompany().shortName.toLocaleUpperCase('tr-TR');
        sheet.getCell('C1').value = title.toLocaleUpperCase('tr-TR');
        sheet.mergeCells('A1:B1');
        sheet.mergeCells(`C1:${lastColumn}1`);
        sheet.getRow(1).height = 30;
        sheet.getRow(2).values = ['NO', 'İSİM', 'SOY İSİM', 'SAYI', 'ODALAMA', 'MEKKE', 'MEDİNE', 'ODA GRUBU', ...(includeRelationships ? ['YAKINLIK'] : [])];
        sheet.getRow(2).height = 23;

        let rowNumber = 3;
        rooms.forEach(room => {
            const roomStart = rowNumber;
            room.occupants.forEach((passenger, index) => {
                const name = splitPassengerName(passenger.name);
                const mekkeRoomNo = passenger.mekkeRoomNo || passenger.roomNo || room.mekkeRoomNo || '';
                const medineRoomNo = passenger.medineRoomNo || room.medineRoomNo || '';
                sheet.addRow([
                    passenger.sheetNo,
                    name.firstName.toLocaleUpperCase('tr-TR'),
                    name.surname.toLocaleUpperCase('tr-TR'),
                    index === 0 ? room.roomSequence : '',
                    index === 0 ? room.roomingLabel : '',
                    mekkeRoomNo,
                    medineRoomNo, passenger.roomGroup || '',
                    ...(includeRelationships ? [window.TurizmPassengerRegistration.relationshipText(passenger, list.passengers)] : [])
                ]);
                sheet.getRow(rowNumber).height = includeRelationships ? 32 : 19;
                rowNumber += 1;
            });
            const roomEnd = rowNumber - 1;
            if (roomEnd > roomStart) {
                sheet.mergeCells(roomStart, 4, roomEnd, 4);
                sheet.mergeCells(roomStart, 5, roomEnd, 5);
            }
        });

        const thinBorder = {
            top: { style: 'thin', color: { argb: 'FF1F1F1F' } },
            left: { style: 'thin', color: { argb: 'FF1F1F1F' } },
            bottom: { style: 'thin', color: { argb: 'FF1F1F1F' } },
            right: { style: 'thin', color: { argb: 'FF1F1F1F' } }
        };

        sheet.getRow(1).eachCell({ includeEmpty: true }, cell => {
            cell.font = { name: 'Calibri', size: cell.col <= 2 ? 14 : 15, bold: true, color: { argb: 'FF111111' } };
            cell.alignment = { vertical: 'middle', horizontal: cell.col <= 2 ? 'left' : 'center' };
            cell.border = thinBorder;
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFFFF' } };
        });

        sheet.getRow(2).eachCell({ includeEmpty: true }, cell => {
            cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF111111' } };
            cell.alignment = { vertical: 'middle', horizontal: 'center' };
            cell.border = thinBorder;
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFE2F0D9' } };
        });

        sheet.eachRow({ includeEmpty: false }, (row, currentRow) => {
            if (currentRow < 3) return;
            row.eachCell({ includeEmpty: true }, cell => {
                const isRoomCell = cell.col === 4 || cell.col === 5;
                cell.font = { name: 'Calibri', size: 11, color: { argb: isRoomCell ? 'FF8B0000' : 'FF111111' }, bold: true };
                cell.alignment = { vertical: 'middle', horizontal: [1, 4, 5, 6, 7].includes(cell.col) ? 'center' : 'left', wrapText: includeRelationships && cell.col === 9 };
                cell.border = thinBorder;
            });
        });

        [8, 24, 22, 9, 14, 16, 16, 12, ...(includeRelationships ? [36] : [])].forEach((width, index) => {
            sheet.getColumn(index + 1).width = width;
        });
        sheet.pageSetup.printArea = `A1:${lastColumn}${Math.max(2, rowNumber - 1)}`;

        try {
            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${safeFileName(list.title)}-odalama.xlsx`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            toast('Excel oda listesi .xlsx olarak indirildi.');
        } catch (error) {
            console.error('Excel dosyası hazırlanamadı.', error);
            toast('Excel dosyası hazırlanamadı.');
        }
    }

    async function exportFlightExcel(id) {
        if (!requirePermission('exportPassengerLists')) return;
        const list = state.passengerLists.find(item => item.id === id);
        if (!list) return;
        if (!window.ExcelJS) {
            toast('Excel hazırlama bileşeni yüklenemedi. Sayfayı yenileyip tekrar deneyin.');
            return;
        }

        const workbook = new window.ExcelJS.Workbook();
        workbook.creator = currentCompany().name;
        workbook.created = new Date();
        const sheet = workbook.addWorksheet('Uçuş Listesi', { views: [{ showGridLines: false, state: 'frozen', ySplit: 5 }] });
        sheet.pageSetup = {
            orientation: 'landscape', fitToPage: true, fitToWidth: 1, fitToHeight: 0, paperSize: 9,
            margins: { left: 0.25, right: 0.25, top: 0.35, bottom: 0.35, header: 0.15, footer: 0.15 }
        };

        const flightDate = getListFlightDate(list);
        const parsedFlightDate = parseLocalDate(flightDate);
        const dateLabel = parsedFlightDate
            ? parsedFlightDate.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long' }).toLocaleUpperCase('tr-TR')
            : String(list.title || 'UÇUŞ').toLocaleUpperCase('tr-TR');
        const route = [airportCode(list.originAirport), airportCode(list.destinationAirport)].filter(Boolean).join('-') || '-';

        sheet.mergeCells('A2:G4');
        sheet.getCell('A2').value = `${dateLabel} UÇAK LİSTESİ`;
        sheet.getCell('A2').font = { name: 'Times New Roman', size: 25, bold: true, color: { argb: 'FF000000' } };
        sheet.getCell('A2').alignment = { horizontal: 'center', vertical: 'middle' };
        sheet.mergeCells('H2:I4');
        sheet.getCell('H2').fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF111318' } };

        try {
            const logoResponse = await fetch(companyLogoUrl(), { cache: 'no-store' });
            if (!logoResponse.ok) throw new Error('Logo alınamadı');
            const logoBytes = new Uint8Array(await logoResponse.arrayBuffer());
            const logoId = workbook.addImage({ buffer: logoBytes, extension: 'png' });
            sheet.addImage(logoId, { tl: { col: 7.08, row: 1.12 }, ext: { width: 185, height: 72 } });
        } catch (error) {
            sheet.getCell('H2').value = currentCompany().shortName.toLocaleUpperCase('tr-TR');
            sheet.getCell('H2').font = { name: 'Calibri', size: 20, bold: true, color: { argb: 'FFFFFFFF' } };
            sheet.getCell('H2').alignment = { horizontal: 'center', vertical: 'middle' };
        }

        const headers = ['NO', 'İSİM', 'SOY İSİM', 'PAS NO', 'BİTİŞ TARİHİ', 'TC NO', 'D.TARİHİ', 'CİNSİYET', 'PARKUR'];
        sheet.getRow(5).values = headers;
        sheet.getRow(5).height = 23;

        const passengers = passengersForList(list);
        passengers.forEach((passenger, index) => {
            const name = splitPassengerName(passenger.name);
            const infant = isPassengerInfant(passenger.birthDate, flightDate);
            const child = IS_APP_MODE && isPassengerChild(passenger.birthDate, flightDate);
            const endDate = parseLocalDate(passenger.passportEnd);
            const birthDate = parseLocalDate(passenger.birthDate);
            const row = sheet.addRow([
                index + 1,
                name.firstName.toLocaleUpperCase('tr-TR'),
                name.surname.toLocaleUpperCase('tr-TR'),
                String(passenger.passportNo || '').toLocaleUpperCase('tr-TR'),
                endDate || '',
                String(passenger.tc || ''),
                birthDate || '',
                infant ? 'BEBEK' : child ? 'ÇOCUK' : String(passenger.gender || '').toLocaleUpperCase('tr-TR'),
                route
            ]);
            row.height = 25;
            row.getCell(4).numFmt = '@';
            row.getCell(6).numFmt = '@';
            row.getCell(5).numFmt = 'dd.mm.yyyy';
            row.getCell(7).numFmt = 'dd.mm.yyyy';
            if (infant) {
                row.getCell(8).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFE699' } };
                row.getCell(8).font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF7F6000' } };
                row.getCell(8).alignment = { horizontal: 'center', vertical: 'middle' };
            } else if (child) {
                row.getCell(8).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFDDEBF7' } };
                row.getCell(8).font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FF1F4E78' } };
                row.getCell(8).alignment = { horizontal: 'center', vertical: 'middle' };
            }
        });

        const thinBorder = {
            top: { style: 'thin', color: { argb: 'FF111111' } }, left: { style: 'thin', color: { argb: 'FF111111' } },
            bottom: { style: 'thin', color: { argb: 'FF111111' } }, right: { style: 'thin', color: { argb: 'FF111111' } }
        };
        for (let rowNumber = 2; rowNumber <= Math.max(5, 5 + passengers.length); rowNumber += 1) {
            const row = sheet.getRow(rowNumber);
            row.eachCell({ includeEmpty: true }, cell => { cell.border = thinBorder; });
        }
        sheet.getRow(5).eachCell({ includeEmpty: true }, cell => {
            cell.font = { name: 'Calibri', size: 11, bold: true, color: { argb: 'FFFFFFFF' } };
            cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FF385D8A' } };
            cell.alignment = { horizontal: 'center', vertical: 'middle' };
            cell.border = thinBorder;
        });
        for (let rowNumber = 6; rowNumber <= 5 + passengers.length; rowNumber += 1) {
            const row = sheet.getRow(rowNumber);
            row.eachCell({ includeEmpty: true }, cell => {
                if (cell.col === 8 && (cell.value === 'BEBEK' || cell.value === 'ÇOCUK')) return;
                cell.font = { name: 'Calibri', size: 11, bold: cell.col <= 3, color: { argb: 'FF111111' } };
                cell.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFF7F7FC' } };
                cell.alignment = { horizontal: 'center', vertical: 'middle' };
                cell.border = thinBorder;
            });
        }
        [6, 17, 19, 15, 16, 16, 15, 14, 14].forEach((width, index) => { sheet.getColumn(index + 1).width = width; });
        sheet.printArea = `A2:I${Math.max(5, 5 + passengers.length)}`;

        try {
            const buffer = await workbook.xlsx.writeBuffer();
            const blob = new Blob([buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${safeFileName(list.title)}-ucus-listesi.xlsx`;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            toast('Excel uçuş listesi .xlsx olarak indirildi.');
        } catch (error) {
            console.error('Excel uçuş listesi hazırlanamadı.', error);
            toast('Excel uçuş listesi hazırlanamadı.');
        }
    }

    function renderPassengerAdmin() {
        updatePassengerEditorMode();
        const list = $('passengerListAdmin');
        if (!list) return;
        window.TurizmWorkspaceLists?.clear(list);
        const openDetailIds = new Set(Array.from(list.querySelectorAll('.passenger-details[open][data-details-list-id]')).map(details => details.dataset.detailsListId));
        const currentlyOpenTour = list.querySelector('.passenger-tour-group[open][data-passenger-tour-group]');
        if (currentlyOpenTour) selectedPassengerTourGroupId = currentlyOpenTour.dataset.passengerTourGroup || '';
        if (!state.passengerLists.length) { list.innerHTML = '<p>Henüz kayıtlı yolcu listesi yok.</p>'; return; }

        const groups = [];
        state.tours.forEach(t => {
            const items = state.passengerLists.filter(l => l.tourId === t.id);
            groups.push({ departureDate:t.departureDate, durationDays:t.durationDays, status:t.status, id: `tour:${t.id}`, title: t.title, type: t.type === 'umre' ? 'Umre' : t.type === 'hac' ? 'Hac' : 'Yurt İçi', items });
        });

        const noTour = state.passengerLists.filter(l => !state.tours.some(t => t.id === l.tourId));
        if (noTour.length) groups.push({ id: 'legacy', title: 'Tur seçilmemiş / eski kayıtlar', type: 'Liste', items: noTour });

        if (IS_APP_MODE) {
            const scope = workspaceTourId();
            const scopeGroup = scope === '__unassigned__' ? 'legacy' : `tour:${scope}`;
            const savedTourGroups = groups.filter(group => group.items.length).filter(group => !scope || group.id === scopeGroup);
            if (scope) selectedPassengerTourGroupId = scopeGroup;
            if (!savedTourGroups.some(group => group.id === selectedPassengerTourGroupId)) selectedPassengerTourGroupId = '';
            list.innerHTML = savedTourGroups.map(group => `<details class="passenger-tour-group" data-passenger-tour-group="${escapeHtml(group.id)}" ${selectedPassengerTourGroupId === group.id ? 'open' : ''}>
                <summary class="passenger-tour-summary"><span class="passenger-tour-name"><strong>${escapeHtml(group.title)}</strong><small>${escapeHtml(group.type)} turu</small></span><span class="passenger-tour-count">${group.items.length} liste</span></summary>
                <div class="passenger-tour-content">${group.items.map(passengerListCard).join('')}</div>
            </details>`).join('') || '<div class="empty">Bu turda henüz kayıtlı yolcu listesi yok.</div>';
        } else {
            list.innerHTML = groups.map(g => `<section class="passenger-group"><div class="passenger-group-head"><h3>${escapeHtml(g.title)}</h3><span>${escapeHtml(g.type)} • ${g.items.length} liste</span></div>${g.items.length ? g.items.map(passengerListCard).join('') : '<div class="empty small">Bu turun altında kayıtlı yolcu listesi yok.</div>'}</section>`).join('');
        }
        if (workspaceUI?.isModern() && !workspaceTourId()) {
            const nodes = [...list.querySelectorAll('[data-passenger-tour-group]')];
            window.TurizmWorkspaceLists?.enhance(list, nodes.map(node=>({...groups.find(g=>g.id===node.dataset.passengerTourGroup),node})),{tours:true,size:6,label:'Yolcu listelerinde tur ara',key:'passengerDirectory'});
        }
        openDetailIds.forEach(id => {
            const details = list.querySelector(`.passenger-details[data-details-list-id="${CSS.escape(id)}"]`);
            if (details) details.open = true;
        });
    }

    function printList(id, orientation = 'landscape') {
        if (!requirePermission('exportPassengerLists')) return;
        const l = state.passengerLists.find(x => x.id === id);
        if (!l) return;
        const tourTitle = (state.tours.find(t => t.id === l.tourId) || {}).title || l.title || '-';

        const total = (l.passengers || []).length;
        const males = (l.passengers || []).filter(p => p.gender === 'Erkek').length;
        const females = (l.passengers || []).filter(p => p.gender === 'Kadın').length;
        const flightDate = getListFlightDate(l);
        const expiringCount = (l.passengers || []).filter(p => isPassportExpiring(p.passportEnd, flightDate)).length;

        const groupsHtml = passengerRoomBlocks(l).map(group => {
            const rows = group.items.map((p, i) => {
                const roomBand = p._band;
                const warningClass = isPassportExpiring(p.passportEnd, flightDate) ? ' passport-print-warning' : '';
                return `<tr class="${roomBand}${warningClass}"><td>${i + 1}</td><td>${escapeHtml(p.name)}</td><td>${escapeHtml(p.gender)}</td><td>${escapeHtml(p.tc)}</td><td>${escapeHtml(p.phone)}</td><td>${escapeHtml(p.passportNo)}</td><td>${escapeHtml(formatDateDMY(p.birthDate))}</td><td>${escapeHtml(formatDateDMY(p.passportStart))}</td><td>${escapeHtml(formatDateDMY(p.passportEnd))}</td><td>${escapeHtml(p.roomPeople || p.room)}</td><td>${escapeHtml(p.mekkeRoomNo || p.roomNo || '')}</td><td>${escapeHtml(p.medineRoomNo || p.roomNo || '')}</td><td>${escapeHtml(p.note)}</td><td>${escapeHtml(window.TurizmPassengerRegistration.relationshipText(p, l.passengers))}</td><td>${escapeHtml(p.roomGroup || '—')}</td><td>${escapeHtml(p.busNo || '—')}</td><td>${escapeHtml(p.seatNo || '—')}</td><td>${escapeHtml(passengerGuideText(l.tourId, p))}</td></tr>`;
            }).join('');
            return `<div class="room-group-block"><h2 class="print-room-title">${escapeHtml(group.title)} (${group.items.length} yolcu)</h2><table><thead><tr><th>No</th><th>Ad Soyad</th><th>Cinsiyet</th><th>TC No</th><th>Telefon</th><th>Pasaport No</th><th>Doğum Tarihi</th><th>Pasaport Başlangıç</th><th>Pasaport Bitiş</th><th>Oda Kişilik</th><th>Mekke</th><th>Medine</th><th>Not</th><th>Yakınlık</th><th>Oda Grubu</th><th>Otobüs</th><th>Koltuk</th><th>Hoca</th></tr></thead><tbody>${rows}</tbody></table></div>`;
        }).join('') || '<p>Bu listede yolcu bilgisi yok.</p>';

        const printCss = `
        @page { size: A4 ${orientation}; margin: 8mm; }
        .room-group-block { border: 2px solid #ccc; padding: 10px; margin-bottom: 15px; border-radius: 8px; page-break-inside: avoid; }
        tr.room-band-blue td { background:#dff2ff !important; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
        tr.room-band-gold td { background:#fff1c7 !important; -webkit-print-color-adjust:exact; print-color-adjust:exact; }
        tr.passport-print-warning td { color:#d32f2f !important; font-weight:700; }
        .print-room-title { font-size: 16px; margin: 0 0 10px; padding: 5px; background: transparent; border: none; color: inherit; }
        .print-meta { margin: 12px 0; font-size: 14px; line-height: 1.6; }
    `;

        const html = `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(l.title)} Yolcu Listesi</title><link rel="stylesheet" href="style.css"><style>${printCss}</style></head><body><div class="print-page passenger-print"><div class="print-head"><div><h1>${escapeHtml(l.title)}</h1><div class="print-meta"><b>Firma:</b> ${escapeHtml(currentCompany().name)} &nbsp; <b>Tur:</b> ${escapeHtml(tourTitle)} &nbsp; <b>Uçuş:</b> ${escapeHtml(formatDateTR(flightDate) || '-')} &nbsp; <b>Rehber:</b> ${escapeHtml(l.leader || '-')}<br><b>Toplam Yolcu:</b> ${total} &nbsp; <b>Erkek:</b> ${males} &nbsp; <b>Kadın:</b> ${females} &nbsp; <b style="color:#d32f2f">Uçuşta 6 Aydan Az Pasaport:</b> <span style="color:#d32f2f; font-weight:bold;">${expiringCount}</span></div></div><img src="${escapeHtml(companyLogoUrl())}" alt="${escapeHtml(currentCompany().name)}"></div>${groupsHtml}<div class="print-notes"><b>Liste Notu:</b><br>${escapeHtml(l.notes || '')}</div></div><script>window.onload=function(){setTimeout(function(){window.print()},300)}<\/script></body></html>`;

        const w = window.open('', '_blank');
        if (w) { w.document.write(html); w.document.close(); } else {
            const blob = new Blob([html], { type: 'text/html' });
            const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = (l.title || 'yolcu-listesi') + '.html'; a.click(); URL.revokeObjectURL(a.href); toast('Popup engellendi. Yazdırma dosyası indirildi.');
        }
    }

    let recoveryUI;
    async function cloudBackupRequest(action,provider,body){
        const res=await fetch(`/api/backup-cloud?action=${encodeURIComponent(action)}${provider?'&provider='+encodeURIComponent(provider):''}`,{method:body?'POST':'GET',cache:'no-store',headers:authorizedHeaders({'Content-Type':'application/json'}),...(body?{body:JSON.stringify(body)}:{})});
        const data=await res.json();if(!res.ok)throw Error(data.error||'Bulut yedek işlemi tamamlanamadı.');return data;
    }
    function installBackupTargets(){
        if(!IS_APP_MODE)return;
        window.TurizmBackupDestinations?.install({ready:()=>adminLoggedIn&&canManageRecovery(),setupAllowed:isAppOwner,cloud:cloudBackupRequest,toast,
            fetchBackup:async()=>{const res=await fetch(`/api/recovery?company=${encodeURIComponent(currentCompanyId)}&action=export`,{cache:'no-store',headers:authorizedHeaders()});const data=await res.json();if(!res.ok)throw Error(data.error||'Sunucu yedeği alınamadı.');const draft=await deviceDraftForBackup();if(draft)data.deviceDraft=draft;return data;}});
    }
    let recoveryCheckPending = false;
    async function checkpointOnLogin(){
        if(!IS_APP_MODE || !adminLoggedIn || !isAppOwner() || recoveryCheckPending)return;
        try{if(Date.now()-Number(localStorage.getItem('turizmRecoveryCheckedAtV1')||0)<86400000)return;}catch(_){}
        recoveryCheckPending=true;
        try{
            const res=await fetch(`/api/recovery?company=${encodeURIComponent(currentCompanyId)}&action=checkpoint`,{method:'POST',headers:authorizedHeaders({'Content-Type':'application/json'}),body:'{}'});
            if(!res.ok)throw Error('Kurtarma kontrolü tamamlanamadı. Yedek ve kurtarma bölümünden tekrar deneyin.');
            try{localStorage.setItem('turizmRecoveryCheckedAtV1',String(Date.now()));}catch(_){}
        }catch(e){toast(e.message);}finally{recoveryCheckPending=false;}
    }
    window.addEventListener('focus',checkpointOnLogin);
    function canManageRecovery(){return isAppOwner() || (IS_APP_MODE && currentAppUser?.permissions?.manageRecovery===true);}
    function openRecovery(){
        if(!canManageRecovery())return;
        recoveryUI ||= window.TurizmRecoveryUI.create({headers:authorizedHeaders,company:()=>currentCompanyId,cloud:cloudBackupRequest,
            state:()=>state,deviceDraft:deviceDraftForBackup,owner:canManageRecovery,admin:isAppOwner,canLeave:()=>!workspaceUI||workspaceUI.canLeave(),toast,
            reload:async()=>{ await window.TurizmCompanyManager.load();const remote=await fetchRemoteData({admin:true});if(!remote)throw Error('Geri yükleme kaydedildi; güncel ekran için Senkronize Et düğmesini kullanın.');state=mergeDefaults(remote);await rememberServerBase(state);await cacheDataLocally(state);busWorkspace?.reset();renderAdmin();workspaceUI?.checkpoint(); },
            restoreTour:async id=>{const before=structuredClone(state);state=window.TurizmTourTrash.restore(state,id);const ok=await saveData({keepLocalAccounting:true,operationBase:before});if(!ok){state=before;await cacheDataLocally(state);}renderAdmin();workspaceUI?.checkpoint();return ok;},
            purgeTour:async id=>{if(!requirePermission('manageTours'))return false;const before=clone(state);state=window.TurizmTourTrash.purge(state,id);const ok=await saveData({operationBase:before});if(!ok){state=before;await cacheDataLocally(state);}renderAdmin();workspaceUI?.checkpoint();return ok;}});
        recoveryUI.open();
    }
    async function deleteAccountingTour(id){
        if(deleteAccountingTour.pending)return;
        if(!requirePermission('manageTours') || workspaceUI&&!workspaceUI.canLeave())return;
        deleteAccountingTour.pending=true;
        try{
        const info=window.TurizmTourTrash.inspect(state,id);
        if(info.lists.length&&!requirePermission('deletePassengerLists'))return;
        if(info.costs&&!requirePermission('manageCosts'))return;
        if(info.bus&&!requirePermission('managePassengers'))return;
        const decision=await window.TurizmRecoveryUI.confirmDelete(info);
        if(!decision)return;
        if(decision==='backup'){
            try{await window.TurizmRecoveryUI.downloadTour(currentCompanyId,state,id);}catch(e){showAppError(e.message);return;}
        }
        const before=structuredClone(state);state=window.TurizmTourTrash.remove(state,id,currentActor());
        const saved=await saveData({keepLocalAccounting:true,operationBase:before});
        if(!saved){state=before;await cacheDataLocally(state);toast('Sunucu onayı alınamadı; önceki kayıtlar ekranda korunuyor. Senkronize Et ile sonucu kontrol edin.');}
        renderAdmin();workspaceUI?.checkpoint();if(saved)toast('Tur silindi. Yedek ve kurtarma → Silinen turlar bölümünden geri alınabilir.');
        }catch(error){toast(error.message||'Tur silinemedi.');}finally{deleteAccountingTour.pending=false;}
    }

    function exportBackup() {
        if (IS_APP_MODE && canManageRecovery()) { openRecovery(); return; }
        if (!requirePermission('exportBackup')) return;
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `${currentCompanyId}-yedek-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
    }

    function bindAdminEvents() {
        const cities=document.createElement('datalist');cities.id='turkeyDepartureCities';
        cities.innerHTML=TURKEY_PROVINCES.map(city=>`<option value="${escapeHtml(city)}"></option>`).join('')+'<option value="İstanbul, Konya"></option>';
        $('tourDepartureCities').after(cities);
        window.addEventListener('focus',refreshIdleAdminData);
    // Bağlantı gelince, pencereye dönülünce ya da durum kutusuna dokununca bekleyen kayıtlar gönderilir.
    window.addEventListener('online',()=>{if(IS_APP_MODE&&state?._meta?.pendingSync)void requestSync();});
    window.addEventListener('focus',()=>{if(IS_APP_MODE&&adminLoggedIn&&state?._meta?.pendingSync)void requestSync();});
    document.getElementById('dataSaveStatus')?.addEventListener('click',()=>{if(state?._meta?.pendingSync)void requestSync();});
        document.addEventListener('visibilitychange',()=>{if(!document.hidden)refreshIdleAdminData();});
        setInterval(refreshIdleAdminData,30000);
        window.installDocumentReader?.({
            allowed: () => hasPermission('managePassengers'),
            context: () => ({
                companyId: currentCompanyId,
                tourId: $('listTourSelect').value,
                tourTitle: state.tours.find(t => t.id === $('listTourSelect').value)?.title || '',
                listId: $('listId').value,
                actor: currentActor(),
                // A changed form invalidates an in-flight read, including a reset to the same tour.
                form: JSON.stringify(readPassengers())
            }),
            find: data => {
                const currentId = $('listId').value;
                const tourId = $('listTourSelect').value;
                const others = state.passengerLists.filter(l => l.tourId === tourId && l.id !== currentId).flatMap(l => l.passengers || []);
                const current = readPassengers();
                const found = window.TurizmDocumentRules.match([...current, ...others], data);
                if (found && !current.includes(found)) throw Error('Bu yolcu seçili programın başka bir listesinde. O listeyi Düzenle ile açıp tekrar okutun.');
                return found;
            },
            apply: data => {
                const passengers = readPassengers();
                const others = state.passengerLists.filter(l => l.tourId === $('listTourSelect').value && l.id !== $('listId').value).flatMap(l => l.passengers || []);
                const found = window.TurizmDocumentRules.match([...passengers, ...others], data);
                if (found && !passengers.includes(found)) throw Error('Yolcu başka listede; ilgili listeyi açın.');
                const item = window.TurizmDocumentRules.merge(found || { id: uid('p_') }, data);
                if (found) passengers[passengers.indexOf(found)] = item; else passengers.push(item);
                $('passengerTable').querySelector('tbody').replaceChildren();
                passengers.forEach(passengerRow);
            }
        });
        if (IS_APP_MODE) {
            // Masaüstü penceresinde yoğun yeniden çizim veya Windows ölçeklendirmesi
            // sırasında ilk tıklamanın boşa gitmemesi için alanı pointer-down anında
            // odakla. Varsayılan tıklamayı engellemediğimiz için select/date panelleri
            // ve details/summary davranışı doğal biçimde çalışmaya devam eder.
            document.addEventListener('pointerdown', event => {
                if (event.pointerType === 'touch' || window.matchMedia('(pointer: coarse)').matches) return;
                const field = event.target.closest && event.target.closest('input, textarea, select');
                if (!field || field.disabled || field.readOnly || field.closest('[hidden]')) return;
                if (document.activeElement !== field) {
                    try { field.focus({ preventScroll: true }); } catch (error) { field.focus(); }
                }
            }, true);
        }
        $('loginBtn').onclick = async () => {
            if ($('loginBtn').disabled) return;
            window.TurizmWorkspaceLogin?.clearError();
            $('loginBtn').disabled = true;
            try {
            const password = $('adminPassword').value;
            const username = $('adminUsername')?.value || 'admin';
            const loginResult = IS_APP_MODE ? await validateDesktopLogin(username, password) : { ok: await validateAdminPassword(password) };
            const ok = loginResult.ok;
            if (ok) {
                $('adminPassword').value = '';
                const loaded = await loadAuthenticatedAdminData();
                if (!loaded) {
                    if (IS_APP_MODE) clearDesktopSession(); else sessionStorage.removeItem(adminPasswordKey());
                    showAppError('Yonetici verileri guvenli sekilde yuklenemedi. Lutfen baglantini kontrol edip tekrar dene.');
                    return;
                }
                adminLoggedIn = true;
                renderAdmin();
                if (isAppOwner()) { loadDesktopUsers(); checkpointOnLogin();window.dispatchEvent(new Event('turizm-authenticated')); }
            } else { $('adminPassword').value=''; showAppError(loginResult.error || 'Şifre hatalı.'); }
            } catch (_) { showAppError('Giriş yapılamadı. Bağlantınızı kontrol edip tekrar deneyin.'); } finally { $('loginBtn').disabled=false; }
        };
        $('adminPassword').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginBtn').click(); });
        if ($('adminUsername')) $('adminUsername').addEventListener('keydown', e => { if (e.key === 'Enter') $('loginBtn').click(); });
        $('logoutBtn').onclick = () => {
            if (workspaceUI && !workspaceUI.canLeave()) return;
            busWorkspace?.reset();
            adminLoggedIn = false;
            if (IS_APP_MODE) clearDesktopSession();
            sessionStorage.removeItem(adminPasswordKey());
            sessionStorage.removeItem('turizmAdminPassword');
            sessionStorage.removeItem('hazeynAdminPassword');
            renderAdmin();
        };
        document.addEventListener('click',e=>{const b=e.target.closest('[data-company-choice]');if(b)switchCompanyAccount(b.dataset.companyChoice);});
        if ($('companySwitcher')) $('companySwitcher').addEventListener('change', event => switchCompanyAccount(event.target.value));
        document.querySelectorAll('.admin-tab').forEach(btn => btn.onclick = () => workspaceUI?.isModern() ? workspaceUI.navigate('', btn.dataset.tab) : switchTab(btn.dataset.tab));
        $('exportBtn').onclick = exportBackup;
        if ($('refreshAdminData')) $('refreshAdminData').onclick = refreshAdminFromServer;
        if ($('desktopUserForm')) $('desktopUserForm').addEventListener('submit', saveDesktopUser);
        if ($('desktopUserReset')) $('desktopUserReset').onclick = resetDesktopUserForm;
        if ($('desktopPermissionsAll')) $('desktopPermissionsAll').onclick = () => document.querySelectorAll('[data-app-permission]').forEach(input => { input.checked = true; });
        if ($('desktopPermissionsNone')) $('desktopPermissionsNone').onclick = () => document.querySelectorAll('[data-app-permission]').forEach(input => { input.checked = false; });
        document.querySelectorAll('[data-app-permission]').forEach(input => input.addEventListener('change', () => {
            const viewPermission = APP_ACTION_VIEW_PERMISSIONS[input.dataset.appPermission];
            if (input.checked && viewPermission) {
                const viewInput = document.querySelector(`[data-app-permission="${viewPermission}"]`);
                if (viewInput) viewInput.checked = true;
            }
        }));
        if ($('desktopUserForm')) resetDesktopUserForm();
        const handleAccountingSearch = event => {
            if (!requirePermission('viewAccounting')) return;
            if (workspaceUI && !workspaceUI.canLeave()) return;
            const typedQuery = event.target.value;
            accountingSearchQuery = typedQuery;
            if (event.target.id === 'globalPassengerSearch' && accountingSearchQuery.trim().length >= 2) {
                if (workspaceUI?.isModern()) workspaceUI.navigate('', 'accounting');
                else switchTab('accounting');
                accountingSearchQuery = typedQuery;
            }
            renderAccounting(accountingSearchQuery);
        };
        if ($('accountingSearch')) $('accountingSearch').addEventListener('input', handleAccountingSearch);
        if ($('globalPassengerSearch')) $('globalPassengerSearch').addEventListener('input', handleAccountingSearch);
        setupPaymentStatusPanel();
        setupNusukPanel();
        setupPassportOverview();
        if ($('costTourSelect')) $('costTourSelect').addEventListener('change', event => {
            if (workspaceUI && !workspaceUI.canLeave()) { event.target.value = selectedCostTourId; return; }
            selectedCostTourId = event.target.value; loadSelectedTourCosts();
        });
        if ($('costCurrency')) $('costCurrency').addEventListener('change', renderCostCalculation);
        if ($('tourCostForm')) {
            $('tourCostForm').addEventListener('submit', saveTourCosts);
            $('tourCostForm').addEventListener('input', event => { if (event.target.matches('[data-cost-field], [data-cost-paid-field]')) renderCostCalculation(); });
        }

        $('tourForm').addEventListener('submit', saveTour);
        $('tourReset').onclick = resetTourForm;
        $('tourImageFile').addEventListener('change', e => previewFile(e.target, src => { tempTourImage = src; $('tourPreview').src = src; }));
        $('tourDetailBannerFile').addEventListener('change', e => previewFile(e.target, src => { tempTourDetailBannerImage = src; $('tourDetailBannerPreview').src = src; }));
        $('tourDetailBannerImage').addEventListener('input', e => { if (!tempTourDetailBannerImage) $('tourDetailBannerPreview').src = e.target.value.trim() || tempTourImage || $('tourImage').value.trim(); });
        $('tourSeoGenerate').onclick = () => fillTourSeo(true);
        $('tourHotelMekkeFile').addEventListener('change', e => previewFiles(e.target, srcs => { tempHotelMekkeImages = uniqueList([...tempHotelMekkeImages, ...srcs]); renderMultiPreview('tourHotelMekkePreview', tempHotelMekkeImages); }));
        $('tourHotelMedineFile').addEventListener('change', e => previewFiles(e.target, srcs => { tempHotelMedineImages = uniqueList([...tempHotelMedineImages, ...srcs]); renderMultiPreview('tourHotelMedinePreview', tempHotelMedineImages); }));
        $('tourGroupFile').addEventListener('change', e => previewFiles(e.target, srcs => { tempTourGroupImages = uniqueList([...tempTourGroupImages, ...srcs]); renderMultiPreview('tourGroupPreview', tempTourGroupImages); }));
        ['tourTitle', 'tourDepartureDate', 'tourType'].forEach(id => $(id).addEventListener(id === 'tourType' ? 'change' : 'input', () => syncTourSlugField(false)));
        $('tourSlug').addEventListener('input', e => {
            if (e.target.value.trim()) e.target.dataset.manual = '1';
            else delete e.target.dataset.manual;
        });
        $('tourSlug').addEventListener('blur', e => { e.target.value = slugifyTR(e.target.value); });

        $('reviewForm').addEventListener('submit', saveReview); $('reviewReset').onclick = resetReviewForm;
        $('galleryForm').addEventListener('submit', saveGallery); $('galleryFile').addEventListener('change', e => previewFile(e.target, src => { tempGalleryImage = src; $('galleryPreview').src = src; }));
        $('staffForm').addEventListener('submit', saveStaff); $('staffReset').onclick = resetStaffForm; $('staffFile').addEventListener('change', e => previewFile(e.target, src => { tempStaffImage = src; $('staffPreview').src = src; }));
        $('blogForm').addEventListener('submit', saveBlog); $('blogReset').onclick = resetBlogForm; $('blogFile').addEventListener('change', e => previewFile(e.target, src => { tempBlogImage = src; $('blogPreview').src = src; }));
        $('settingsForm').addEventListener('submit', saveSettings);
        if ($('heroBannerFile')) $('heroBannerFile').addEventListener('change', e => previewFile(e.target, src => { tempHeroBannerImage = src; $('heroBannerPreview').src = src; }));
        if ($('staffBannerFile')) $('staffBannerFile').addEventListener('change', e => previewFile(e.target, src => { tempStaffBannerImage = src; $('staffBannerPreview').src = src; }));
        if ($('blogBannerFile')) $('blogBannerFile').addEventListener('change', e => previewFile(e.target, src => { tempBlogBannerImage = src; $('blogBannerPreview').src = src; }));
        if ($('saveHeroBanner')) $('saveHeroBanner').onclick = saveHeroBanner;
        if ($('resetHeroBanner')) $('resetHeroBanner').onclick = resetHeroBannerForm;

        new MutationObserver(refreshPassengerRelations).observe($('passengerTable').querySelector('tbody'), { childList: true });
        $('listTourSelect').addEventListener('change', e => {
            if (workspaceUI && !workspaceUI.canLeave()) { e.target.value = $('listTourId').value; return; }
            const tourId = e.target.value;
            const t = state.tours.find(x => x.id === tourId);
            const savedList = state.passengerLists.find(x => x.tourId === tourId);
            $('listTourId').value = tourId;

            if (savedList) {
                loadPassengerListForm(savedList);
                toast('Bu programa ait kayıtlı yolcular açıldı.');
                return;
            }

            $('listId').value = '';
            $('listLeader').value = '';
            $('listNotes').value = '';
            if ($('listOriginAirport')) $('listOriginAirport').value = 'SAW';
            if ($('listDestinationAirport')) $('listDestinationAirport').value = t && (t.type === 'umre' || t.type === 'hac') ? 'JED' : '';
            $('passengerTable').querySelector('tbody').innerHTML = '';
            passengerRow();
            passengerRow();
            if (t) {
                $('listTitle').value = t.title;
                $('listDate').value = t.departureDate || '';
            }
            workspaceUI?.checkpoint('tab-passengers');
        });
        ['listOriginAirport', 'listDestinationAirport'].forEach(id => {
            if ($(id)) $(id).addEventListener('input', event => { event.target.value = airportCode(event.target.value); });
        });
        $('addPassengerRow').onclick = () => { if (requirePermission('managePassengers')) passengerRow(); };
        $('savePassengerList').onclick = savePassengerList;
        $('clearPassengerList').onclick = clearPassengerForm;
        $('passengerTable').addEventListener('click', async e => { if (e.target.classList.contains('remove-row') && requirePermission('managePassengers')) { const row=e.target.closest('tr'), name=row.querySelector('.p-name')?.value.trim()||'İsimsiz yolcu'; if(await askAppConfirmation(name+' listeden çıkarılsın mı? Değişiklik Listeyi Kaydet ile kaydedilir.')) { row.remove(); ensurePassengerRows(); $('passengerTable').dispatchEvent(new Event('input',{bubbles:true})); } } });
        $('passengerTable').addEventListener('change', e => { if (IS_APP_MODE && e.target.classList.contains('p-room-people')) syncPassengerRowPrice(e.target.closest('tr'), true); });

        document.addEventListener('dragstart', (e) => {
            const bannerItem = e.target.closest && e.target.closest('.hero-banner-admin-item');
            if (bannerItem) { dragHeroBannerInfo = { id: bannerItem.dataset.heroBannerId }; bannerItem.classList.add('dragging'); if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', JSON.stringify(dragHeroBannerInfo)); } return; }
            const row = e.target.closest && e.target.closest('.passenger-order-row');
            if (!row) return;
            if (!hasPermission('managePassengers')) { e.preventDefault(); return; }
            if (surnameSortedLists.has(row.dataset.listId)) { e.preventDefault(); toast('Manuel taşıma için önce “Manuel Sıraya Dön” düğmesine bas.'); return; }
            dragPassengerInfo = { listId: row.dataset.listId, index: Number(row.dataset.passengerIndex) }; row.classList.add('dragging'); if (e.dataTransfer) { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', JSON.stringify(dragPassengerInfo)); e.dataTransfer.setDragImage?.(row, 24, 20); }
        });

        document.addEventListener('dragover', (e) => {
            const bannerItem = e.target.closest && e.target.closest('.hero-banner-admin-item');
            if (bannerItem && dragHeroBannerInfo) { e.preventDefault(); bannerItem.classList.add('drag-over'); if (e.dataTransfer) e.dataTransfer.dropEffect = 'move'; return; }
            // Uzun listede sürüklerken ekranın kenarına gelince sayfa kendiliğinden kayar.
            if (dragPassengerInfo) dragAutoScroll(e);
            const row = e.target.closest && e.target.closest('.passenger-order-row');
            if (!row || !dragPassengerInfo || row.dataset.listId !== dragPassengerInfo.listId) return;
            if (!requirePermission('managePassengers')) { dragPassengerInfo = null; return; }
            e.preventDefault(); row.classList.add('drag-over'); if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
        });

        document.addEventListener('dragleave', (e) => {
            const bannerItem = e.target.closest && e.target.closest('.hero-banner-admin-item'); if (bannerItem) bannerItem.classList.remove('drag-over');
            const row = e.target.closest && e.target.closest('.passenger-order-row'); if (row) row.classList.remove('drag-over');
        });

        document.addEventListener('drop', async (e) => {
            const bannerItem = e.target.closest && e.target.closest('.hero-banner-admin-item');
            if (bannerItem && dragHeroBannerInfo) { e.preventDefault(); bannerItem.classList.remove('drag-over'); const changed = reorderHeroBanner(dragHeroBannerInfo.id, bannerItem.dataset.heroBannerId); dragHeroBannerInfo = null; if (changed) { if (!await saveData()) return; renderHeroBannerAdmin(); applySettings(); toast('Banner sırası güncellendi.'); } return; }
            const row = e.target.closest && e.target.closest('.passenger-order-row');
            if (!row || !dragPassengerInfo || row.dataset.listId !== dragPassengerInfo.listId) return;
            e.preventDefault(); row.classList.remove('drag-over'); const { listId, index } = dragPassengerInfo; dragPassengerInfo = null; if (!requirePermission('managePassengers')) return; await swapPassengerRooms(listId, index, Number(row.dataset.passengerIndex));
        });

        document.addEventListener('dragend', () => {
            dragPassengerInfo = null; dragHeroBannerInfo = null;
            document.querySelectorAll('.passenger-order-row.dragging,.passenger-order-row.drag-over,.hero-banner-admin-item.dragging,.hero-banner-admin-item.drag-over').forEach(el => el.classList.remove('dragging', 'drag-over'));
        });

        document.addEventListener('change', async (e) => {
            const relationshipOption = e.target.closest && e.target.closest('[data-rooming-relationships]');
            if (relationshipOption) {
                const listId = relationshipOption.dataset.roomingRelationships;
                const key = roomingRelationshipKey(listId);
                if (relationshipOption.checked) roomingRelationshipLists.add(key);
                else roomingRelationshipLists.delete(key);
                const list = state.passengerLists.find(item => item.id === listId);
                const preview = relationshipOption.closest('[data-list-card]')?.querySelector('.rooming-preview');
                if (list && preview) preview.outerHTML = roomingSheetHtml(list);
                return;
            }
            const roomNo = e.target.closest && e.target.closest('[data-room-no-index]');
            if (roomNo) { await updatePassengerRoomField(roomNo.dataset.listId, Number(roomNo.dataset.roomNoIndex), roomNo.dataset.roomField || 'roomNo', roomNo.value.trim()); return; }
            const roomPeople = e.target.closest && e.target.closest('[data-room-people-index]');
            if (roomPeople) { await updatePassengerRoomField(roomPeople.dataset.listId, Number(roomPeople.dataset.roomPeopleIndex), 'roomPeople', roomPeople.value); }
        });

        document.addEventListener('click', async (e) => {
            const passengerTourSummary = e.target.closest && e.target.closest('.passenger-tour-summary');
            if (passengerTourSummary) {
                const selectedGroup = passengerTourSummary.closest('.passenger-tour-group');
                if (selectedGroup && !selectedGroup.open) {
                    document.querySelectorAll('.passenger-tour-group[open]').forEach(group => { if (group !== selectedGroup) group.open = false; });
                    selectedPassengerTourGroupId = selectedGroup.dataset.passengerTourGroup || '';
                } else if (selectedGroup) selectedPassengerTourGroupId = '';
                return;
            }

            const roomingBoard = e.target.closest && e.target.closest('[data-rooming-board]');
            if (roomingBoard) { openRoomingBoard(roomingBoard.dataset.roomingBoard); return; }

            const showProgramPayments = e.target.closest && e.target.closest('[data-ps-show-program]');
            if (showProgramPayments) {
                paymentStatusPanel?.selectProgram(showProgramPayments.dataset.psShowProgram);
                return;
            }

            const openDebtor = e.target.closest && e.target.closest('[data-open-debtor]');
            if (openDebtor) {
                if (!requirePermission('viewAccounting')) return;
                if (workspaceUI && !workspaceUI.canLeave()) return;
                const debtorName = String(openDebtor.dataset.debtorName || '').trim();
                accountingSearchQuery = debtorName;
                renderAccounting(debtorName);
                setTimeout(() => {
                    const card = document.querySelector(`[data-account-card][data-list-id="${CSS.escape(openDebtor.dataset.debtorList || '')}"][data-passenger-id="${CSS.escape(openDebtor.dataset.openDebtor || '')}"]`);
                    if (card) { window.TurizmWorkspaceLists?.reveal($('accountingSearchResults'),card); card.querySelector('details')?.setAttribute('open', ''); card.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
                }, 0);
                return;
            }
            const accountingCard = e.target.closest && e.target.closest('[data-account-card]');
            const saveAccountPrice = e.target.closest && e.target.closest('[data-save-account-price]');
            if (saveAccountPrice && accountingCard) { await savePassengerAccountPrice(accountingCard); return; }
            const resetAccountPrice = e.target.closest && e.target.closest('[data-reset-account-price]');
            if (resetAccountPrice && accountingCard) { await resetPassengerAccountPrice(accountingCard); return; }
            const addPayment = e.target.closest && e.target.closest('[data-add-payment]');
            if (addPayment && accountingCard) { await addPassengerPayment(accountingCard); return; }
            const sendWelcome = e.target.closest && e.target.closest('[data-send-welcome-whatsapp]');
            if (sendWelcome && accountingCard) {
                await sendWhatsAppWelcome(accountingCard.dataset.listId, accountingCard.dataset.passengerId);
                return;
            }
            const printReceipt = e.target.closest && e.target.closest('[data-print-receipt]');
            if (printReceipt && accountingCard) {
                const opened = printPaymentReceipt(accountingCard.dataset.listId, accountingCard.dataset.passengerId, printReceipt.dataset.printReceipt);
                if (!opened) toast('Makbuz dosyası indirildi; açıp yazdırabilirsin.');
                return;
            }
            const sendReceipt = e.target.closest && e.target.closest('[data-send-receipt-whatsapp]');
            if (sendReceipt && accountingCard) {
                await sendWhatsAppReceipt(accountingCard.dataset.listId, accountingCard.dataset.passengerId, sendReceipt.dataset.sendReceiptWhatsapp);
                return;
            }
            const voidPayment = e.target.closest && e.target.closest('[data-void-payment]');
            if (voidPayment && accountingCard) { await voidPassengerPayment(accountingCard, voidPayment.dataset.voidPayment); return; }

            const editDesktopUserButton = e.target.closest && e.target.closest('[data-edit-desktop-user]');
            if (editDesktopUserButton) { editDesktopUser(editDesktopUserButton.dataset.editDesktopUser); return; }
            const deleteDesktopUserButton = e.target.closest && e.target.closest('[data-delete-desktop-user]');
            if (deleteDesktopUserButton && await askAppConfirmation('Bu çalışan kullanıcısı silinsin mi?')) {
                try { await desktopApi('delete-user', { method: 'POST', body: { id: deleteDesktopUserButton.dataset.deleteDesktopUser } }); await loadDesktopUsers(); toast('Çalışan kullanıcısı silindi.'); }
                catch (error) { toast(error.message || 'Kullanıcı silinemedi.'); }
                return;
            }

            const delTour = e.target.closest('[data-delete-tour]');
            if (delTour) {
                if (!requirePermission('manageTours')) return;
                const tourId = delTour.dataset.deleteTour;
                if(IS_APP_MODE){ await deleteAccountingTour(tourId); return; }
                const foundTour = state.tours.find(x => x.id === tourId);
                if (foundTour && normalizedTourStatus(foundTour) === 'draft' && await askAppConfirmation('Taslak program silinsin mi?')) {
                    state.tours = state.tours.filter(x => x.id !== tourId);
                    if (!await saveData()) return; renderTourAdmin(); renderPassengerTourSelect(); renderDashboard(); toast('Taslak silindi.');
                } else if (foundTour && normalizedTourStatus(foundTour) !== 'draft' && await askAppConfirmation('Program sona ermiş olarak arşivlensin mi? Sayfası ve Google bağlantısı korunacaktır.')) {
                    foundTour.status = 'completed';
                    if (!await saveData()) return; renderTourAdmin(); renderPassengerTourSelect(); renderDashboard(); toast('Program arşivlendi; sayfası korunuyor.');
                }
            }
            const editTourBtn = e.target.closest('[data-edit-tour]'); if (editTourBtn) editTour(editTourBtn.dataset.editTour);

            const delReview = e.target.closest('[data-delete-review]');
            if (delReview && await askAppConfirmation('Yorum silinsin mi?')) { state.reviews = state.reviews.filter(x => x.id !== delReview.dataset.deleteReview); if (!await saveData()) return; renderReviewAdmin(); renderDashboard(); toast('Yorum silindi.'); }
            const editReviewBtn = e.target.closest('[data-edit-review]'); if (editReviewBtn) editReview(editReviewBtn.dataset.editReview);

            const delGallery = e.target.closest('[data-delete-gallery]');
            if (delGallery && await askAppConfirmation('Görsel silinsin mi?')) { state.gallery = state.gallery.filter(x => x.id !== delGallery.dataset.deleteGallery); if (!await saveData()) return; renderGalleryAdmin(); renderDashboard(); toast('Görsel silindi.'); }

            const editStaffBtn = e.target.closest('[data-edit-staff]'); if (editStaffBtn) editStaff(editStaffBtn.dataset.editStaff);
            const delStaff = e.target.closest('[data-delete-staff]');
            if (delStaff && await askAppConfirmation('Ekip üyesi silinsin mi?')) { state.staff = (state.staff || []).filter(x => x.id !== delStaff.dataset.deleteStaff); if (!await saveData()) return; renderStaffAdmin(); renderDashboard(); toast('Kadro silindi.'); }

            const editBlogBtn = e.target.closest('[data-edit-blog]'); if (editBlogBtn) editBlog(editBlogBtn.dataset.editBlog);
            const delBlog = e.target.closest('[data-delete-blog]');
            if (delBlog && await askAppConfirmation('Yazı silinsin mi?')) { state.blogs = (state.blogs || []).filter(x => x.id !== delBlog.dataset.deleteBlog); if (!await saveData()) return; renderBlogAdmin(); renderDashboard(); toast('Yazı silindi.'); }

            const editHeroBannerBtn = e.target.closest('[data-edit-hero-banner]'); if (editHeroBannerBtn) editHeroBanner(editHeroBannerBtn.dataset.editHeroBanner);
            const delHeroBanner = e.target.closest('[data-delete-hero-banner]');
            if (delHeroBanner && await askAppConfirmation('Banner silinsin mi?')) { state.settings.heroBanners = (state.settings.heroBanners || []).filter(x => x.id !== delHeroBanner.dataset.deleteHeroBanner); if (!await saveData()) return; renderHeroBannerAdmin(); applySettings(); toast('Banner silindi.'); }

            const editList = e.target.closest('[data-edit-list]'); if (editList) editPassengerList(editList.dataset.editList);
            const surnameToggle = e.target.closest('[data-surname-toggle]');
            if (surnameToggle) {
                const listId = surnameToggle.dataset.surnameToggle;
                if (surnameSortedLists.has(listId)) surnameSortedLists.delete(listId); else surnameSortedLists.add(listId);
                renderPassengerAdmin();
                toast(surnameSortedLists.has(listId) ? 'Aynı soyadlı yolcular geçici olarak yan yana gösteriliyor.' : 'Manuel yolcu sırasına dönüldü.');
            }

            // YAZDIRMA YÖNETİMİ
            const printListBtn = e.target.closest('[data-print-list]');
            if (printListBtn) printList(printListBtn.dataset.printList, printListBtn.dataset.ori);
            const excelListBtn = e.target.closest('[data-excel-list]');
            if (excelListBtn) exportRoomingExcel(excelListBtn.dataset.excelList);
            const flightExcelBtn = e.target.closest('[data-flight-excel-list]');
            if (flightExcelBtn) exportFlightExcel(flightExcelBtn.dataset.flightExcelList);

            const delList = e.target.closest('[data-delete-list]');
            if (delList) {
                if (delList.dataset.deleting || !requirePermission('deletePassengerLists')) return;
                delList.dataset.deleting = '1';
                try {
                    if (!await askAppConfirmation('Yolcu listesi silinsin mi?')) return;
                    delList.disabled = true; delList.textContent = 'Siliniyor…';
                    const id = delList.dataset.deleteList;
                    surnameSortedLists.delete(id);
                    state.passengerLists = state.passengerLists.filter(x => x.id !== id);
                    if (!await saveData()) return;
                    if ($('listId').value === id) clearPassengerForm();
                    renderPassengerAdmin(); renderDashboard(); toast('Liste silindi.');
                } finally {
                    delete delList.dataset.deleting;
                    delList.disabled = false; delList.textContent = 'Sil';
                }
            }
        });
    }

    document.addEventListener('DOMContentLoaded', async () => {
        if (IS_APP_MODE) {
            try { await window.TurizmCompanyManager.load(); currentCompanyId=normalizeCompanyId(requestedCompany||localStorage.getItem('turizmLastCompany')); } catch(e){ showAppError(e.message); }
            window.TurizmCompanyManager.install({headers:authorizedHeaders,owner:isAppOwner,canLeave:()=>!workspaceUI||workspaceUI.canLeave(),toast,changed:async change=>{if(change?.deleted===currentCompanyId){await switchCompanyAccount(window.TurizmCompanies.ids[0]);return;}updateCompanyBranding();renderAdmin();['tab-passengers','tab-tours','tab-costs','tab-accounting'].forEach(id=>workspaceUI?.checkpoint(id));}});
            setupMobileAppInstall();
        }
        // Admin girişini uzak veri yüklemesine bağlama. Supabase yavaşlasa veya
        // geçici olarak cevap vermese bile şifre alanı ve giriş düğmesi çalışsın.
        if (page === 'admin') {
            localStorage.setItem('turizmLastCompany', currentCompanyId);
            updateCompanyBranding();
            bindAdminEvents();
            initWorkspaceUI();
            installBackupTargets();
            window.TurizmTheme?.install();
            window.TurizmTheme?.ready();
            if (IS_APP_MODE && await restoreDesktopSession()) {
                adminLoggedIn = await loadAuthenticatedAdminData();
                if (!adminLoggedIn) clearDesktopSession();
                if (adminLoggedIn && isAppOwner()) { loadDesktopUsers(); checkpointOnLogin();window.dispatchEvent(new Event('turizm-authenticated')); }
            }
            renderAdmin();
        }

        state = state || await loadData();
        if (page === 'public') {
            renderPublic();
            window.addEventListener('focus', refreshPublicData);
            window.addEventListener('pageshow', refreshPublicData);
            window.addEventListener('storage', event => { if (event.key === 'hazeynData') refreshPublicData(); });
            document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshPublicData(); });
            window.setInterval(refreshPublicData, 30000);
        }
        if (page === 'admin') renderAdmin();
    });

})();
