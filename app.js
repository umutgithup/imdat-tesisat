/* ==========================================================================
   İMDAT TESİSAT — İnteraktif Prototip Motoru
   Telefon: 0535 457 34 77 | Bölge: Beşiktaş & Şişli
   ========================================================================== */

const PHONE_RAW = '905354573477';
const PHONE_DISPLAY = '0535 457 34 77';

function waUrl(message) {
  return `https://wa.me/${PHONE_RAW}?text=${encodeURIComponent(message)}`;
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove('show'), 3200);
}

/* --------------------------------------------------------------------------
   1. Mobile Menu Toggle
   -------------------------------------------------------------------------- */
function initMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  if (!toggle || !nav) return;
  toggle.addEventListener('click', () => nav.classList.toggle('open'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
}

/* --------------------------------------------------------------------------
   2. Deterministic Crisp SVG QR Code Matrix Generator (for Passport)
   -------------------------------------------------------------------------- */
function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function renderQrSvg(container, payload) {
  if (!container) return;
  const size = 21;
  let seed = hashString(payload);
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const isFinder = (r, c) => {
    const inCorner = (rr, cc) => r >= rr && r < rr + 7 && c >= cc && c < cc + 7;
    const drawFinder = (rr, cc) => {
      const dr = r - rr, dc = c - cc;
      return dr === 0 || dr === 6 || dc === 0 || dc === 6 || (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4);
    };
    if (inCorner(0, 0)) return drawFinder(0, 0) ? 1 : 0;
    if (inCorner(0, size - 7)) return drawFinder(0, size - 7) ? 1 : 0;
    if (inCorner(size - 7, 0)) return drawFinder(size - 7, 0) ? 1 : 0;
    return null;
  };

  let rects = '';
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const f = isFinder(r, c);
      let dark = false;
      if (f !== null) {
        dark = f === 1;
      } else if ((r === 7 && (c < 8 || c >= size - 8)) || (c === 7 && (r < 8 || r >= size - 8))) {
        dark = false;
      } else if (r === 6 || c === 6) {
        dark = (r + c) % 2 === 0;
      } else {
        dark = rand() > 0.48;
      }
      if (dark) rects += `<rect x="${c}" y="${r}" width="1" height="1" fill="#050911"/>`;
    }
  }
  container.innerHTML = `<svg viewBox="0 0 ${size} ${size}" width="100%" height="100%" shape-rendering="crispEdges" role="img" aria-label="Dijital Yapı Karnesi QR Kodu">${rects}</svg>`;
}

/* --------------------------------------------------------------------------
   3. Interactive Fault Diagnostic Decision Tree Engine
   -------------------------------------------------------------------------- */
const DIAG_TREES = {
  root: {
    step: 'ADIM 1 / 3 — BELİRTİ SEÇİMİ',
    question: 'Sisteminizde hangi anomaliyi gözlemliyorsunuz?',
    progress: 22,
    options: [
      { id: 'kok', code: 'SYM-01', title: 'Banyoda nem / koku var', desc: 'Rögar/gider kokusu, derz arası nem veya duvar kabarması' },
      { id: 'petek', code: 'SYM-02', title: 'Peteklerin altı ısınmıyor', desc: 'Üst kısım sıcak, alt bölge soğuk veya son petek zayıf' },
      { id: 'basinc', code: 'SYM-03', title: 'Su basıncı düşük / dalgalanıyor', desc: 'Duşta ani sıcaklık değişimi, zayıf akış veya kombi basınç düşümü' },
      { id: 'kacak', code: 'SYM-04', title: 'Gizli su kaçağı şüphesi', desc: 'Alt kata damlama, yüksek fatura veya kapalı muslukta dönen sayaç' }
    ]
  },
  kok: {
    step: 'ADIM 2 / 3 — LOKALİZASYON',
    question: 'Koku veya nem en çok hangi senaryoda belirginleşiyor?',
    progress: 58,
    options: [
      { id: 'kok_sifon', code: 'LOC-A', title: 'Rüzgarlı havada / duş sonrası', desc: 'Süzgeç çevresinden ağır kanal kokusu yükseliyor' },
      { id: 'kok_derz', code: 'LOC-B', title: 'Sürekli duvar dibinde nem', desc: 'Boya kabarması veya süpürgelikte ıslaklık var' }
    ]
  },
  kok_sifon: {
    step: 'ADIM 3 / 3 — YAPI YAŞI',
    question: 'Binanın tesisat yaşı yaklaşık nedir?',
    progress: 86,
    options: [
      { id: 'RES_KOK_SIFON_OLD', code: 'BLD-15+', title: '15+ yıl (eski pik/PVC hat)', desc: 'Beşiktaş/Şişli klasik apartman hattı' },
      { id: 'RES_KOK_SIFON_NEW', code: 'BLD-NEW', title: '0–15 yıl (yeni / tadilatlı)', desc: 'Güncel PPRC / sessiz boru hattı' }
    ]
  },
  kok_derz: {
    step: 'ADIM 3 / 3 — SU KULLANIMI',
    question: 'Nem sadece duş alırken mi artıyor yoksa 24 saat sabit mi?',
    progress: 86,
    options: [
      { id: 'RES_KOK_DERZ_USE', code: 'PAT-USE', title: 'Kullanımda artıyor', desc: 'Atık su / izolasyon kaynaklı belirti' },
      { id: 'RES_KOK_DERZ_CONST', code: 'PAT-24H', title: '24 saat sabit / büyüyor', desc: 'Temiz su basınçlı hat şüphesi' }
    ]
  },
  petek: {
    step: 'ADIM 2 / 3 — DAĞILIM',
    question: 'Isınma problemi kaç petekte görülüyor?',
    progress: 58,
    options: [
      { id: 'petek_multi', code: 'RAD-ALL', title: 'Birden fazla / son petekler', desc: 'Özellikle kombiye uzak odalar soğuk' },
      { id: 'petek_single', code: 'RAD-ONE', title: 'Sadece 1–2 petek', desc: 'Diğer odalar normal ısınıyor' }
    ]
  },
  petek_multi: {
    step: 'ADIM 3 / 3 — BAKIM GEÇMİŞİ',
    question: 'En son ne zaman makinalı tesisat temizliği yapıldı?',
    progress: 86,
    options: [
      { id: 'RES_PETEK_SLUDGE', code: 'MNT-2Y+', title: '2 yıldan uzun / hiç', desc: 'Tortu ve çamurlaşma riski yüksek' },
      { id: 'RES_PETEK_BALANCE', code: 'MNT-REC', title: 'Son 1–2 yıl içinde', desc: 'Hidrolik balans / reglaj gerekebilir' }
    ]
  },
  petek_single: {
    step: 'ADIM 3 / 3 — VANA / HAVA',
    question: 'Petek üstünden şırıltı veya hava sesi geliyor mu?',
    progress: 86,
    options: [
      { id: 'RES_PETEK_AIR', code: 'SND-YES', title: 'Evet, su sesi var', desc: 'Hava birikimi veya eğim problemi' },
      { id: 'RES_PETEK_VALVE', code: 'SND-NO', title: 'Hayır, sessiz ama ılık', desc: 'Termostatik vana / kolektör daralması' }
    ]
  },
  basinc: {
    step: 'ADIM 2 / 3 — SAYAÇ & KOMBİ',
    question: 'Kombi basınç barı kendi kendine düşüyor mu?',
    progress: 58,
    options: [
      { id: 'basinc_drop', code: 'BAR-DRP', title: 'Evet, haftada 0.5–1 bar düşüş', desc: 'Sürekli su basmak gerekiyor' },
      { id: 'basinc_flow', code: 'BAR-FLW', title: 'Hayır, musluk debisi zayıf', desc: 'İki musluk açıldığında akış düşüyor' }
    ]
  },
  basinc_drop: {
    step: 'ADIM 3 / 3 — GENLEŞME',
    question: 'Kombi altında damlama veya emniyet ventili akıntısı var mı?',
    progress: 86,
    options: [
      { id: 'RES_BASINC_TANK', code: 'CMP-YES', title: 'Evet, alt kısımda iz var', desc: 'Genleşme tankı / emniyet ventili' },
      { id: 'RES_BASINC_HIDDEN', code: 'CMP-NO', title: 'Hayır, görünür ıslaklık yok', desc: 'Zemin altı kalorifer hattı kaçağı' }
    ]
  },
  basinc_flow: {
    step: 'ADIM 3 / 3 — KAT / DÜZEN',
    question: 'Dairede aynı sorun sıcak ve soğuk suda mı?',
    progress: 86,
    options: [
      { id: 'RES_BASINC_MAIN', code: 'FLW-BOTH', title: 'İkisinde de zayıf', desc: 'Ana hat / basınç düşürücü / eski galvaniz' },
      { id: 'RES_BASINC_HOT', code: 'FLW-HOT', title: 'Sadece sıcak suda zayıf', desc: 'Plakalı eşanjör kireçlenmesi' }
    ]
  },
  kacak: {
    step: 'ADIM 2 / 3 — SAYAÇ TESTİ',
    question: 'Tüm musluklar kapalıyken su sayacındaki küçük yıldız dönüyor mu?',
    progress: 58,
    options: [
      { id: 'kacak_yes', code: 'MTR-RUN', title: 'Evet, yavaş da olsa dönüyor', desc: 'Basınçlı temiz su hattı kaçağı' },
      { id: 'kacak_no', code: 'MTR-STP', title: 'Hayır, sayaç tamamen sabit', desc: 'Atık su / gider veya derz sızıntısı' }
    ]
  },
  kacak_yes: {
    step: 'ADIM 3 / 3 — BELİRTİ KONUMU',
    question: 'Sızıntı belirtisi nerede görünüyor?',
    progress: 86,
    options: [
      { id: 'RES_KACAK_CLEAN', code: 'POS-FLR', title: 'Alt komşu tavanı / duvar', desc: 'Kırmadan akustik + termal nokta tespiti' },
      { id: 'RES_KACAK_METER', code: 'POS-BILL', title: 'Sadece yüksek fatura', desc: 'Gömme rezervuar veya toprak altı hat' }
    ]
  },
  kacak_no: {
    step: 'ADIM 3 / 3 — KAMERA İHTİYACI',
    question: 'Damlama belirli saatlerde (duş/çamaşır makinesi) mi oluyor?',
    progress: 86,
    options: [
      { id: 'RES_KACAK_DRAIN', code: 'DRN-YES', title: 'Evet, gider kullanımına bağlı', desc: 'Endoskopik boru içi kamera taraması' },
      { id: 'RES_KACAK_GROUT', code: 'DRN-NO', title: 'Islak zemin / kabarma şeklinde', desc: 'Su yalıtımı & silikon/derz yenileme' }
    ]
  }
};

const DIAG_RESULTS = {
  RES_KOK_SIFON_OLD: {
    code: 'DIAG-KOK-401',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-copper',
    title: 'Sulu/Sızdırmaz Sifon Kaybı & Eski Ana Kolon Havalandırma Problemi',
    eta: '45 – 90 dk',
    causes: [
      { label: 'Kuru/bozuk yer süzgeci sifonu (kokuyu kesmiyor)', pct: 56 },
      { label: 'Eski PVC/pik ek yerinde conta gevşemesi', pct: 29 },
      { label: 'Ana kolon havalık (şaft) negatif basınç vakumu', pct: 15 }
    ],
    advice: 'Kırma işlemi yapılmadan önce endoskopik kamera ve duman testi ile koku kaynağı noktasal doğrulanır; ardından kuru tip (bilyalı/çekvalfli) mühendislik süzgeci ve conta revizyonu uygulanır.'
  },
  RES_KOK_SIFON_NEW: {
    code: 'DIAG-KOK-402',
    severity: 'DÜŞÜK–ORTA RİSK',
    badgeClass: 'badge-water',
    title: 'Klozet/Lavabo Fleks Contası veya Kuru Sifon Vakumu',
    eta: '30 – 60 dk',
    causes: [
      { label: 'Klozet kada / esnek bağlantı contası kaçağı', pct: 52 },
      { label: 'Duş kanalı koku tutucu hazne eksilmesi', pct: 33 },
      { label: 'S-sifon eğim/havalandırma yetersizliği', pct: 15 }
    ],
    advice: 'Çoğu yeni banyoda sorun fayans kırmadan 1 saat içinde çözülür. Kada/conta sızdırmazlığı lazerli nem ölçer ve duman testiyle doğrulanır.'
  },
  RES_KOK_DERZ_USE: {
    code: 'DIAG-IZO-214',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-copper',
    title: 'Atık Su Sızıntısı veya Duş Kabini Su Yalıtım İhlali',
    eta: '1 – 2 saat keşif + müdahale',
    causes: [
      { label: 'Bozulmuş derz/silikon hatlarından şap altına geçiş', pct: 61 },
      { label: 'Duş gideri boğaz contası ayrılması', pct: 27 },
      { label: 'Klozet taharet/iç takım gizli sızıntısı', pct: 12 }
    ],
    advice: 'Eski derzler raspa ile açılmadan üstüne sürülen silikon kalıcı olmaz. Önce nem haritası çıkarılır, gider boğazı kamerayla kontrol edilir.'
  },
  RES_KOK_DERZ_CONST: {
    code: 'DIAG-KCK-109',
    severity: 'YÜKSEK RİSK',
    badgeClass: 'badge-danger',
    title: 'Basınçlı Temiz Su Hattında Mikro Kaçak Şüphesi',
    eta: 'Acil (45 dk içinde varış)',
    causes: [
      { label: 'Duvar içi PPRC kaynak ekinde terleme/çatlak', pct: 58 },
      { label: 'Aplike batarya iç eksantrik conta kaçağı', pct: 28 },
      { label: 'Eski galvaniz dişli bağlantıda korozyon', pct: 14 }
    ],
    advice: 'Kırma yapmadan akustik dinleme + termal kamera + manometre basınç düşüm testi uygulanır. Sadece tek fayans noktasında cerrahi müdahale planlanır.'
  },
  RES_PETEK_SLUDGE: {
    code: 'DIAG-ISI-305',
    severity: 'VERİM KAYBI (%25-35)',
    badgeClass: 'badge-copper',
    title: 'Radyatör Alt Bölgesinde Çamurlaşma (Manyetit Tortu Birikimi)',
    eta: '1.5 – 2.5 saat',
    causes: [
      { label: 'Düşük debili petek diplerinde demir oksit/tortu çökmesi', pct: 68 },
      { label: 'Kombi dönüş filtresi (pislik tutucu) tıkanması', pct: 22 },
      { label: 'Ters bağlantı veya yetersiz pompa hızı', pct: 10 }
    ],
    advice: 'Sadece petek havasını almak çözmez. Çift yönlü darbeli (pulsasyonlu) makine + koruyucu inhibitör ile temizlik sonrası termal kamera ile önce/sonra sıcaklık haritası verilir.'
  },
  RES_PETEK_BALANCE: {
    code: 'DIAG-ISI-312',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-water',
    title: 'Hidrolik Dengesizlik (Reglaj / Debi Dağıtım Hatası)',
    eta: '60 – 90 dk',
    causes: [
      { label: 'Kombiye yakın peteklerin tüm debiyi çekmesi', pct: 64 },
      { label: 'Kolektör / reglaj vanalarının yanlış ayarı', pct: 26 },
      { label: 'Boru çap daralması (eski hat geçişleri)', pct: 10 }
    ],
    advice: 'Termal kamera ile tüm peteklerin giriş/çıkış ΔT farkı ölçülür ve her radyatöre hassas hidrolik reglaj ayarı uygulanır.'
  },
  RES_PETEK_AIR: {
    code: 'DIAG-ISI-301',
    severity: 'DÜŞÜK RİSK',
    badgeClass: 'badge-water',
    title: 'Hava Kilidi veya Ters Eğim Kaynaklı Sirkülasyon Kesintisi',
    eta: '30 – 45 dk',
    causes: [
      { label: 'Petek üst cebinde biriken hava', pct: 60 },
      { label: 'Hatalı petek montaj eğimi', pct: 25 },
      { label: 'Otomatik purjör arızası', pct: 15 }
    ],
    advice: 'Tüm hat basıncı 1.5 bar seviyesine dengelenip purjör tahliyesi yapılır; tekrarlayan hava varsa sistemde mikro kaçak kontrol edilir.'
  },
  RES_PETEK_VALVE: {
    code: 'DIAG-ISI-308',
    severity: 'DÜŞÜK–ORTA RİSK',
    badgeClass: 'badge-water',
    title: 'Vana İğnesi Yapışması veya Kolektör Çıkış Daralması',
    eta: '45 dk',
    causes: [
      { label: 'Termostatik vana piminin kapalı konumda takılması', pct: 55 },
      { label: 'Alt dönüş vanasının kısık kalması', pct: 30 },
      { label: 'Giriş-çıkış çapraz bağlantı hatası', pct: 15 }
    ],
    advice: 'Petek sökülmeden vana mekanizması ve ΔT sıcaklık ölçümü yapılarak sorun hızlıca giderilir.'
  },
  RES_BASINC_TANK: {
    code: 'DIAG-BSN-502',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-copper',
    title: 'Genleşme Tankı Hava Eksikliği / Emniyet Ventili Kaçağı',
    eta: '45 – 75 dk',
    causes: [
      { label: 'Genleşme tankı membran havasının düşmesi', pct: 62 },
      { label: '3 bar emniyet ventilinin kireçlenip kaçırması', pct: 28 },
      { label: 'Doldurma musluğu geri kaçırması', pct: 10 }
    ],
    advice: 'Kombi altı hatları ve tank ön basıncı dijital manometre ile ölçülür; gereksiz parça değişimi yapılmaz.'
  },
  RES_BASINC_HIDDEN: {
    code: 'DIAG-KCK-118',
    severity: 'YÜKSEK RİSK',
    badgeClass: 'badge-danger',
    title: 'Zemin Altı Kalorifer Devresinde Gizli Basınç Kaybı',
    eta: 'Acil Teşhis (60 dk)',
    causes: [
      { label: 'Şap altı PPRC/PEX ek yerinde mikro sızıntı', pct: 66 },
      { label: 'Kolektör rekorlarında ısı genleşmeli terleme', pct: 24 },
      { label: 'Duvar içi dirsek çatlağı', pct: 10 }
    ],
    advice: 'Kombi hattı izole edilip 24 saatlik dijital basınç testi + termal kamera ile noktasal kaçak konumu kırmadan tespit edilir.'
  },
  RES_BASINC_MAIN: {
    code: 'DIAG-BSN-510',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-water',
    title: 'Ana Hat Daralması / Basınç Düşürücü & Eski Boru Korozyonu',
    eta: '60 dk ölçüm',
    causes: [
      { label: 'Eski galvaniz boru içinde kireç/pas kesit daralması', pct: 50 },
      { label: 'Bina girişi basınç düşürücü (regülatör) ayarsızlığı', pct: 34 },
      { label: 'Daire girişi çekvalf / sayaç filtresi tıkanması', pct: 16 }
    ],
    advice: 'Statik ve dinamik basınç ölçümü (Bar + L/dk) yapılarak sorunun daire içi mi bina ana hattı mı olduğu net raporlanır.'
  },
  RES_BASINC_HOT: {
    code: 'DIAG-BSN-515',
    severity: 'DÜŞÜK–ORTA RİSK',
    badgeClass: 'badge-water',
    title: 'Sıcak Su Hattı / Plakalı Eşanjör Kireçlenmesi',
    eta: '60 – 90 dk',
    causes: [
      { label: 'Kombi plakalı eşanjörde kireç tıkanması', pct: 58 },
      { label: 'Batarya perlatörü veya termostatik kartuş tortusu', pct: 28 },
      { label: 'Sıcak su PPRC kaynak sırasında çap daralması', pct: 14 }
    ],
    advice: 'Soğuk su debisiyle karşılaştırmalı ölçüm yapılır; gerekiyorsa eşanjör debi testi ve kimyasal/mekanik açma uygulanır.'
  },
  RES_KACAK_CLEAN: {
    code: 'DIAG-KCK-101',
    severity: 'YÜKSEK RİSK',
    badgeClass: 'badge-danger',
    title: 'Aktif Temiz Su Kaçağı — Kırmadan Noktasal Tespit Önerilir',
    eta: 'Acil (45 dk içinde varış)',
    causes: [
      { label: 'Şap/duvar içi basınçlı boru ek noktası kaçağı', pct: 63 },
      { label: 'Batarya veya gömme rezervuar iç bağlantı sızıntısı', pct: 25 },
      { label: 'Eski demir/galvaniz dişli parça delinmesi', pct: 12 }
    ],
    advice: 'Lütfen daire giriş vanasını geçici kapatıp sayacı gözlemleyin. Akustik dinleme ve termal kamera ile yalnızca tek seramik alanı açarak onarım + Dijital Yapı Karnesi kaydı yapılır.'
  },
  RES_KACAK_METER: {
    code: 'DIAG-KCK-104',
    severity: 'ORTA–YÜKSEK RİSK',
    badgeClass: 'badge-copper',
    title: 'Sessiz Tüketim Kaçağı (Gömme Rezervuar / Ana Besleme)',
    eta: '60 dk',
    causes: [
      { label: 'Gömme rezervuar boşaltma contası sızıntısı', pct: 59 },
      { label: 'Bahçe / bodrum toprak altı hat kaçağı', pct: 26 },
      { label: 'Kombi doldurma veya şofben emniyet sızıntısı', pct: 15 }
    ],
    advice: 'Gömme rezervuarlar marka/modeline göre kırılmadan iç mekanizma revizyonu ile çözülür; yüksek su faturası genellikle 1. günde durur.'
  },
  RES_KACAK_DRAIN: {
    code: 'DIAG-GDR-601',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-copper',
    title: 'Atık Su / Pimaş Hattında Ek Yeri Açılması veya Çatlak',
    eta: '60 – 90 dk kamera taraması',
    causes: [
      { label: 'Pimaş boru contasında kayma veya ters eğim', pct: 54 },
      { label: 'Duş/lavabo sifon altı gizli gevşeme', pct: 32 },
      { label: 'Tıkanıklık kaynaklı geri taşma/sızma', pct: 14 }
    ],
    advice: 'HD endoskopik boru kamerası ile hat içi metre metre görüntülenir; gerekirse lokal onarım veya robotla açma yapılır.'
  },
  RES_KACAK_GROUT: {
    code: 'DIAG-IZO-220',
    severity: 'ORTA RİSK',
    badgeClass: 'badge-water',
    title: 'Islak Hacim Su Yalıtımı / Derz Geçirgenliği',
    eta: 'Keşif + aynı gün rapor',
    causes: [
      { label: 'Eski derz boşluklarından su yürümesi', pct: 64 },
      { label: 'Duş teknesi / küvet silikon kesilmesi', pct: 24 },
      { label: 'Süzgeç boğazında su tutma eksikliği', pct: 12 }
    ],
    advice: 'Termal + nem ölçüm cihazıyla boru kaçağı olmadığı doğrulandıktan sonra gereksiz kırım yapmadan epoksi/su geçirmez derz ve yalıtım çözümü sunulur.'
  }
};

function initDiagnostics() {
  const container = document.getElementById('diagBody');
  const progressBar = document.getElementById('diagProgressBar');
  const traceLog = document.getElementById('diagTraceLog');
  if (!container) return;

  let history = [];
  let currentNode = 'root';

  function addLog(tag, text, cls = 'tag') {
    if (!traceLog) return;
    const now = new Date();
    const ts = now.toTimeString().slice(0, 8);
    const line = document.createElement('div');
    line.innerHTML = `<span class="ts">[${ts}]</span> <span class="${cls}">${tag}</span> ${text}`;
    traceLog.appendChild(line);
    traceLog.scrollTop = traceLog.scrollHeight;
  }

  function render() {
    if (DIAG_RESULTS[currentNode]) {
      const res = DIAG_RESULTS[currentNode];
      if (progressBar) progressBar.style.width = '100%';
      const msg = `Merhaba İmdat Tesisat, web sitenizdeki İnteraktif Arıza Teşhis aracını kullandım.\n\nArıza Kodu: ${res.code}\nÖn Teşhis: ${res.title}\nRisk Seviyesi: ${res.severity}\n\nUygun keşif saatinizi paylaşabilir misiniz?`;
      const barsHtml = res.causes.map(c => `
        <div class="cause-row">
          <div class="cause-top">
            <span>${c.label}</span>
            <strong class="font-mono text-water">%${c.pct}</strong>
          </div>
          <div class="cause-track"><div class="cause-fill" style="width:${c.pct}%"></div></div>
        </div>
      `).join('');

      container.innerHTML = `
        <div class="diag-step-label">ANALİZ TAMAMLANDI — KÖK NEDEN RAPORU</div>
        <div class="diag-result-box">
          <div class="diag-code-banner">
            <div>
              <div style="font-size:0.72rem;color:#94a3b8;font-family:var(--font-mono)">OTOMATİK ARIZA KODU</div>
              <div class="diag-ticket-id">${res.code}</div>
            </div>
            <span class="${res.badgeClass}">${res.severity}</span>
          </div>
          <h3 style="font-size:1.25rem;margin-bottom:8px;">${res.title}</h3>
          <div style="font-family:var(--font-mono);font-size:0.8rem;color:#94a3b8;margin-bottom:14px;">
            Tahmini Müdahale: <strong style="color:#f1f5f9">${res.eta}</strong> &nbsp;|&nbsp; Bölge: Beşiktaş / Şişli
          </div>
          <div style="font-family:var(--font-mono);font-size:0.72rem;color:#64748b;text-transform:uppercase;letter-spacing:0.05em;">OLASI ROOT-CAUSE DAĞILIMI</div>
          <div class="cause-bar-list">${barsHtml}</div>
          <p style="margin:0 0 18px;font-size:0.9rem;color:#cbd5e1;padding:12px;background:rgba(14,165,233,0.08);border-left:3px solid var(--water);border-radius:6px;">
            <strong class="text-water">Mühendis Tavsiyesi:</strong> ${res.advice}
          </p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a class="btn btn-ok" target="_blank" rel="noopener" href="${waUrl(msg)}">
              WhatsApp ile ${res.code} Gönder
            </a>
            <a class="btn btn-primary" href="tel:+${PHONE_RAW}">
              Hemen Ara: ${PHONE_DISPLAY}
            </a>
            <button type="button" class="btn btn-outline" id="diagCopyCode">Kodu Kopyala</button>
          </div>
        </div>
        <div class="diag-nav">
          <button type="button" class="btn btn-outline btn-sm" id="diagBack">← Önceki Adım</button>
          <button type="button" class="btn btn-outline btn-sm" id="diagReset">↻ Yeni Teşhis Başlat</button>
        </div>
      `;

      addLog('RESULT', `Ticket=${res.code} | "${res.title}"`, 'warn');
      document.getElementById('diagCopyCode')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(res.code).catch(() => {});
        showToast(`Arıza kodu kopyalandı: ${res.code}`);
      });
    } else {
      const node = DIAG_TREES[currentNode];
      if (progressBar) progressBar.style.width = node.progress + '%';
      const opts = node.options.map(o => `
        <button type="button" class="diag-option" data-next="${o.id}" data-code="${o.code}" data-title="${o.title}">
          <span class="opt-code">${o.code}</span>
          <span class="opt-title">${o.title}</span>
          <span class="opt-desc">${o.desc}</span>
        </button>
      `).join('');

      container.innerHTML = `
        <div class="diag-step-label">${node.step}</div>
        <h3 class="diag-question">${node.question}</h3>
        <div class="diag-options">${opts}</div>
        <div class="diag-nav">
          ${history.length ? '<button type="button" class="btn btn-outline btn-sm" id="diagBack">← Önceki Adım</button>' : '<span class="font-mono text-muted" style="font-size:0.78rem;">Karar ağacı hazır • v2.4</span>'}
          <button type="button" class="btn btn-outline btn-sm" id="diagReset">↻ Sıfırla</button>
        </div>
      `;

      container.querySelectorAll('.diag-option').forEach(btn => {
        btn.addEventListener('click', () => {
          history.push(currentNode);
          currentNode = btn.dataset.next;
          addLog('INPUT', `${btn.dataset.code} → ${btn.dataset.title}`, 'ok');
          render();
        });
      });
    }

    document.getElementById('diagBack')?.addEventListener('click', () => {
      if (history.length) {
        currentNode = history.pop();
        addLog('NAV', 'Önceki düğüme dönüldü', 'tag');
        render();
      }
    });

    document.getElementById('diagReset')?.addEventListener('click', () => {
      history = [];
      currentNode = 'root';
      if (traceLog) traceLog.innerHTML = '';
      addLog('INIT', 'Teşhis motoru sıfırlandı. Belirti bekleniyor...', 'tag');
      render();
    });
  }

  addLog('INIT', 'İmdat Tesisat Diagnostic Engine v2.4 hazır.', 'ok');
  addLog('ZONE', 'Aktif saha kapsamı: Beşiktaş & Şişli.', 'tag');
  render();
}

/* --------------------------------------------------------------------------
   4. Digital Building Passport (Dijital Tesisat & Yapı Karnesi)
   -------------------------------------------------------------------------- */
const PASSPORTS = {
  bsk: {
    id: 'DAIRE-BSK-2026-042',
    title: 'Akaretler Sıraevler • Kat 3 Daire 6',
    district: 'Beşiktaş / İstanbul',
    date: '14 Kasım 2026',
    owner: 'E. Yılmaz (Devredilebilir)',
    engineer: 'İmdat Tesisat + Bilgisayar Müh. Denetimi',
    warranty: '14 Kasım 2031',
    testPressure: '6.2 Bar (24 Saat / 0.00 Bar Düşüm)',
    pipeStd: 'PN20 Cam Elyaf Takviyeli PPRC',
    qrPayload: 'https://imdattesisat.com/karne?id=DAIRE-BSK-2026-042',
    materials: [
      { item: 'Soğuk / Sıcak Temiz Su Hattı', brand: 'Fırat Boru PN20', spec: 'Ø25 / Ø20 mm Alüminyum/Kompozit', lot: 'FRT-26-88412', warranty: '10 Yıl' },
      { item: 'Sessiz Atık Su (Pimaş) Hattı', brand: 'Pilsa Silent 3-Layer', spec: 'Ø100 / Ø50 mm 16 dB', lot: 'PLS-26-44109', warranty: '10 Yıl' },
      { item: 'Gömme Rezervuar Modülü', brand: 'Geberit Duofix Sigma', spec: 'Çift kademe 3/6 L + servis kapağı', lot: 'GBR-91204-TR', warranty: '5 Yıl' },
      { item: 'Basınç Düşürücü & Filtre', brand: 'Honeywell D06F', spec: 'Ayarlı 3.5 Bar + manometreli', lot: 'HNY-5518-B', warranty: '5 Yıl' },
      { item: 'Akıllı Kaçak Sensörü + Vana', brand: 'İmdat OS Kit v1', spec: 'Nem + Wi-Fi otomatik kesme', lot: 'IOS-BSK-042', warranty: '3 Yıl' }
    ],
    tests: [
      { name: 'Statik Hidrostatik Basınç Testi', val: '6.2 Bar / 24 saat', delta: '0.00 Bar', status: 'GEÇTİ' },
      { name: 'Atık Su Duman & Eğim Testi', val: '%2.1 eğim / sıfır kaçak', delta: 'OK', status: 'GEÇTİ' },
      { name: 'Termal Kamera İzoterm Kontrolü', val: 'ΔT Homojen Dağılım', delta: '0 anomali', status: 'GEÇTİ' },
      { name: 'Lokal Nem & Yalıtım Ölçümü', val: '%9.4 kuru şap', delta: 'OK', status: 'GEÇTİ' }
    ],
    maintenance: [
      { date: '14 Kas 2026', task: 'İlk teslim hidrostatik test & dijital karne kaydı', state: 'TAMAMLANDI' },
      { date: '14 Kas 2027', task: 'Basınç düşürücü filtre temizliği & kaçak sensörü batarya testi', state: 'PLANLANDI' },
      { date: '14 Kas 2028', task: 'Kombi / radyatör hidrolik balans & termal tarama kontrolü', state: 'PLANLANDI' }
    ]
  },
  sis: {
    id: 'DAIRE-SIS-2026-118',
    title: 'Nişantaşı Valikonağı • Kat 5 Daire 11',
    district: 'Şişli / İstanbul',
    date: '02 Aralık 2026',
    owner: 'S. Demir (Devredilebilir)',
    engineer: 'İmdat Tesisat + Bilgisayar Müh. Denetimi',
    warranty: '02 Aralık 2031',
    testPressure: '6.0 Bar (24 Saat / 0.00 Bar Düşüm)',
    pipeStd: 'Kalde PN25 Kompozit + Oksijen Bariyerli PEX',
    qrPayload: 'https://imdattesisat.com/karne?id=DAIRE-SIS-2026-118',
    materials: [
      { item: 'Ana Dağıtım Temiz Su Hattı', brand: 'Kalde PN25', spec: 'Ø32 → Ø20 mm kolektörlü', lot: 'KLD-26-77310', warranty: '10 Yıl' },
      { item: 'Yerden Isıtma / Radyatör Hattı', brand: 'Rehau Rautherm S', spec: 'Ø17x2.0 Oksijen Bariyerli', lot: 'RHU-26-99021', warranty: '10 Yıl' },
      { item: 'Ankastre Duş & Batarya Gövdesi', brand: 'Grohe Rapido SmartBox', spec: '3 yollu pirinç iç gövde', lot: 'GRH-35600-0', warranty: '5 Yıl' },
      { item: 'Kolektör & Debimetre Grubu', brand: 'Danfoss FHF-6', spec: '6 ağızlı otomatik balanslı', lot: 'DNF-61820', warranty: '5 Yıl' },
      { item: 'Sirkülasyon & Basınç Pompası', brand: 'Grundfos Scala2', spec: 'Sabit basınçlı inverter', lot: 'GRF-98562862', warranty: '3 Yıl' }
    ],
    tests: [
      { name: 'Temiz Su Basınç Dayanım Testi', val: '6.0 Bar / 24 saat', delta: '0.00 Bar', status: 'GEÇTİ' },
      { name: 'Kolektör Döngü Debi Dengesi', val: '2.4 L/dk ± %3', delta: 'Dengeli', status: 'GEÇTİ' },
      { name: 'Termal Görüntüleme (Isıtma)', val: 'Yüzey 26.8 °C homojen', delta: '0 soğuk nokta', status: 'GEÇTİ' },
      { name: 'Gider Kamera Kayıt Arşivi', val: '18.4 m Full-HD kayıt', delta: 'OK', status: 'GEÇTİ' }
    ],
    maintenance: [
      { date: '02 Ara 2026', task: 'Komple altyapı teslimi & X-Ray duvar haritası oluşturma', state: 'TAMAMLANDI' },
      { date: '02 Ara 2027', task: 'Grundfos pompa check-valve & filtre kontrolü', state: 'PLANLANDI' },
      { date: '02 Ara 2028', task: 'Kolektör debimetre & antifriz/inhibitör pH ölçümü', state: 'PLANLANDI' }
    ]
  }
};

function initPassport() {
  const frame = document.getElementById('passportFrame');
  if (!frame) return;

  const params = new URLSearchParams(window.location.search);
  let activeKey = params.get('id') === 'DAIRE-SIS-2026-118' ? 'sis' : 'bsk';

  function renderPassport() {
    const p = PASSPORTS[activeKey];
    const setText = (id, v) => {
      const el = document.getElementById(id);
      if (el) el.textContent = v;
    };

    setText('ppId', p.id);
    setText('ppTitle', p.title);
    setText('ppDistrict', p.district);
    setText('ppDate', p.date);
    setText('ppOwner', p.owner);
    setText('ppWarranty', p.warranty);
    setText('ppPressure', p.testPressure);
    setText('ppPipeStd', p.pipeStd);
    setText('ppQrId', p.id);

    renderQrSvg(document.getElementById('ppQrBox'), p.qrPayload);

    const matBody = document.getElementById('ppMaterialsBody');
    if (matBody) {
      matBody.innerHTML = p.materials.map(m => `
        <tr>
          <td><strong>${m.item}</strong></td>
          <td>${m.brand}</td>
          <td>${m.spec}</td>
          <td class="font-mono text-water">${m.lot}</td>
          <td><span class="badge-ok">${m.warranty}</span></td>
        </tr>
      `).join('');
    }

    const testBody = document.getElementById('ppTestsBody');
    if (testBody) {
      testBody.innerHTML = p.tests.map(t => `
        <tr>
          <td><strong>${t.name}</strong></td>
          <td class="font-mono">${t.val}</td>
          <td class="font-mono text-ok">${t.delta}</td>
          <td><span class="badge-ok">✓ ${t.status}</span></td>
        </tr>
      `).join('');
    }

    const mntBody = document.getElementById('ppMaintenanceBody');
    if (mntBody) {
      mntBody.innerHTML = p.maintenance.map(m => `
        <tr>
          <td class="font-mono"><strong>${m.date}</strong></td>
          <td>${m.task}</td>
          <td><span class="${m.state === 'TAMAMLANDI' ? 'badge-ok' : 'badge-water'}">${m.state}</span></td>
        </tr>
      `).join('');
    }

    document.querySelectorAll('[data-passport]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.passport === activeKey);
    });
  }

  document.querySelectorAll('[data-passport]').forEach(btn => {
    btn.addEventListener('click', () => {
      activeKey = btn.dataset.passport;
      renderPassport();
      showToast(`Karne yüklendi: ${PASSPORTS[activeKey].id}`);
    });
  });

  // Tabs
  document.querySelectorAll('.passport-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      document.querySelectorAll('.passport-tab').forEach(t => t.classList.toggle('active', t === tab));
      document.querySelectorAll('.tab-pane').forEach(pane => pane.classList.toggle('active', pane.id === target));
    });
  });

  // X-Ray Layer Slider
  const xraySlider = document.getElementById('xraySlider');
  const tileLayer = document.getElementById('tileOverlayLayer');
  const xrayPct = document.getElementById('xrayPct');
  if (xraySlider && tileLayer) {
    const updateXray = () => {
      const v = Number(xraySlider.value);
      tileLayer.style.opacity = String(1 - v / 100);
      if (xrayPct) xrayPct.textContent = `%${v} X-Ray`;
    };
    xraySlider.addEventListener('input', updateXray);
    updateXray();
  }

  // Share / Transfer Modal
  const transferBtn = document.getElementById('btnTransferPassport');
  const modal = document.getElementById('transferModal');
  const modalClose = document.getElementById('modalClose');
  const confirmTransfer = document.getElementById('confirmTransfer');

  transferBtn?.addEventListener('click', () => modal?.classList.add('open'));
  modalClose?.addEventListener('click', () => modal?.classList.remove('open'));
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
  confirmTransfer?.addEventListener('click', () => {
    const input = document.getElementById('newOwnerInput');
    const name = input?.value?.trim() || 'Yeni Ev Sahibi';
    PASSPORTS[activeKey].owner = `${name} (Devredildi)`;
    renderPassport();
    modal?.classList.remove('open');
    showToast(`Dijital karne "${name}" adına devredildi (simülasyon).`);
  });

  document.getElementById('btnCopyPassport')?.addEventListener('click', () => {
    const url = PASSPORTS[activeKey].qrPayload;
    navigator.clipboard?.writeText(url).catch(() => {});
    showToast(`Karne linki kopyalandı: ${PASSPORTS[activeKey].id}`);
  });

  document.getElementById('btnPrintPassport')?.addEventListener('click', () => window.print());

  renderPassport();
}

/* --------------------------------------------------------------------------
   5. Live Telemetry & Real-time Pressure Chart ("Mühendis Gözüyle")
   -------------------------------------------------------------------------- */
function initTelemetry() {
  const canvas = document.getElementById('pressureCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let leakActive = false;
  let valveClosed = false;
  const points = Array.from({ length: 46 }, (_, i) => 3.45 + Math.sin(i * 0.25) * 0.06);

  const elPress = document.getElementById('valPressure');
  const elFlow = document.getElementById('valFlow');
  const elHum = document.getElementById('valHumidity');
  const elTemp = document.getElementById('valTemp');
  const cardLeak = document.getElementById('cardLeak');
  const cardPress = document.getElementById('cardPressure');
  const leakStatusBadge = document.getElementById('leakStatusBadge');
  const btnSimLeak = document.getElementById('btnSimLeak');
  const btnResetSim = document.getElementById('btnResetSim');

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = Math.max(300, Math.floor(rect.width * dpr));
    canvas.height = Math.floor(220 * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawChart() {
    const w = canvas.getBoundingClientRect().width || 600;
    const h = 220;
    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = 'rgba(148,163,184,0.1)';
    ctx.lineWidth = 1;
    for (let g = 1; g < 5; g++) {
      const y = (h / 5) * g;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Threshold line (2.6 bar)
    const mapY = (val) => h - ((val - 0) / 5.0) * (h - 24) - 12;
    const thY = mapY(2.6);
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = 'rgba(239,68,68,0.45)';
    ctx.beginPath();
    ctx.moveTo(0, thY);
    ctx.lineTo(w, thY);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.fillStyle = 'rgba(248,113,113,0.75)';
    ctx.font = '11px monospace';
    ctx.fillText('ALARM EŞİĞİ: 2.60 BAR', 10, thY - 6);

    // Line & Gradient Fill
    const stepX = w / (points.length - 1);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    if (leakActive && !valveClosed) {
      grad.addColorStop(0, 'rgba(239,68,68,0.35)');
      grad.addColorStop(1, 'rgba(239,68,68,0.0)');
    } else {
      grad.addColorStop(0, 'rgba(56,189,248,0.32)');
      grad.addColorStop(1, 'rgba(56,189,248,0.0)');
    }

    ctx.beginPath();
    points.forEach((p, idx) => {
      const x = idx * stepX;
      const y = mapY(p);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = (leakActive && !valveClosed) ? '#ef4444' : (valveClosed ? '#f59e0b' : '#38bdf8');
    ctx.lineWidth = 2.4;
    ctx.stroke();

    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Last point marker
    const lastX = w;
    const lastY = mapY(points[points.length - 1]);
    ctx.beginPath();
    ctx.arc(lastX - 3, lastY, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = (leakActive && !valveClosed) ? '#ef4444' : '#38bdf8';
    ctx.fill();
  }

  function tick() {
    let nextP = 3.45 + (Math.random() - 0.5) * 0.1;
    let flow = 0.0;
    let hum = 44 + (Math.random() - 0.5) * 1.4;
    let temp = 22.8 + (Math.random() - 0.5) * 0.3;

    if (leakActive && !valveClosed) {
      const prev = points[points.length - 1];
      nextP = Math.max(1.85, prev - 0.28 + (Math.random() - 0.5) * 0.08);
      flow = 4.6 + Math.random() * 0.8;
      hum = 78 + Math.random() * 5;
      if (nextP < 2.2) {
        valveClosed = true;
        showToast('OTOMATİK VANA KAPATILDI: Kaçak izole edildi!');
      }
    } else if (valveClosed) {
      nextP = 0.15 + Math.random() * 0.05;
      flow = 0.0;
      hum = 69 + Math.random() * 2;
    }

    points.push(nextP);
    if (points.length > 46) points.shift();

    if (elPress) elPress.textContent = nextP.toFixed(2);
    if (elFlow) elFlow.textContent = flow.toFixed(1);
    if (elHum) elHum.textContent = Math.round(hum).toString();
    if (elTemp) elTemp.textContent = temp.toFixed(1);

    if (cardLeak && cardPress && leakStatusBadge) {
      if (leakActive && !valveClosed) {
        cardLeak.classList.add('alert');
        cardPress.classList.add('alert');
        leakStatusBadge.className = 'badge-danger';
        leakStatusBadge.textContent = 'ALARM: KAÇAK';
      } else if (valveClosed) {
        cardLeak.classList.remove('alert');
        cardPress.classList.remove('alert');
        leakStatusBadge.className = 'badge-copper';
        leakStatusBadge.textContent = 'VANA KAPALI';
      } else {
        cardLeak.classList.remove('alert');
        cardPress.classList.remove('alert');
        leakStatusBadge.className = 'badge-ok';
        leakStatusBadge.textContent = 'GÜVENLİ';
      }
    }

    drawChart();
  }

  btnSimLeak?.addEventListener('click', () => {
    leakActive = true;
    valveClosed = false;
    showToast('Simülasyon başladı: Banyolarda basınç düşüşü izleniyor...');
  });

  btnResetSim?.addEventListener('click', () => {
    leakActive = false;
    valveClosed = false;
    for (let i = 0; i < points.length; i++) points[i] = 3.45 + Math.sin(i * 0.25) * 0.05;
    tick();
    showToast('Sensör sistemi normale döndürüldü (3.45 Bar).');
  });

  resize();
  window.addEventListener('resize', () => { resize(); drawChart(); });
  tick();
  setInterval(tick, 900);
}

/* --------------------------------------------------------------------------
   6. DevOps Renovation Pipeline Inspector
   -------------------------------------------------------------------------- */
const PIPELINE_STAGES = [
  {
    num: 'STAGE 01',
    name: '01_KESIF',
    duration: '~45 dk',
    log: `$ imdat survey --district=besiktas --mode=laser
[OK] Lazer metre ile ıslak hacim 3D ölçüleri alındı
[OK] Bina ana kolon yaşı: 22 yıl (eski galvaniz tespit)
[OK] Mevcut sayaç statik basınç: 4.1 Bar
[OK] Keşif özeti ve şeffaf kalem-kalem teklif PDF üretildi`,
    checks: ['Daire içi su basınç/debi ölçümü', 'Sabit fiyatlı malzeme + işçilik tablosu', 'Tahmini iş günü takvimi (SLA)']
  },
  {
    num: 'STAGE 02',
    name: '02_TERMAL',
    duration: '~30 dk',
    log: `$ imdat scan --thermal --acoustic --camera
[OK] Termal kamera (FLIR): 3 ısıtma hattı işaretlendi
[OK] Akustik dinleme: Gizli sızıntı noktası ±5cm doğrulandı
[OK] Endoskopik gider kamerası: 12.4m pimaş tarandı
[INFO] Gereksiz kırım alanı %74 azaltıldı`,
    checks: ['Kırmadan noktasal arıza haritası', 'Öncesi video/fotoğraf kayıt arşivi', 'Komşu daire etki değerlendirmesi']
  },
  {
    num: 'STAGE 03',
    name: '03_MIMARI',
    duration: '1 Gün',
    log: `$ imdat plan --layers=water,drain,electric --cad=2d
[OK] Kolektör merkezi servis kapağı arkasına alındı
[OK] PPRC hat güzergahları 90° dikey şematik çizildi
[OK] Atık su eğimi %2.2 olarak kilitlendi
[OK] Müşteri dijital onay imzası alındı (v1.2)`,
    checks: ['Boru güzergah katman planı (X-Ray)', 'Marka & seri numarası BOM listesi', 'Aksesuar/seramik aks hizalama']
  },
  {
    num: 'STAGE 04',
    name: '04_MONTAJ',
    duration: '2–5 Gün',
    log: `$ imdat deploy --pipe=PN20 --drain=silent --temp=260C
[OK] Eski hatlar demonte edildi, şaft temizlendi
[OK] Fırat/Kalde PPRC füzyon kaynak ısıları loglandı
[OK] Sessiz 3 katmanlı pimaş kelepçeleri titreşim contalı
[OK] Kapatmadan önce tüm duvar içi hatlar fotoğraflandı`,
    checks: ['Termal füzyon standart sıcaklık kontrolü', 'Gürültü önleyici akustik boru kelepçesi', 'Duvar kapatılmadan önce fotoğraflı kayıt']
  },
  {
    num: 'STAGE 05',
    name: '05_TEST',
    duration: '24 Saat',
    log: `$ imdat qa --pressure-test=6.2bar --duration=24h
[00:00] Başlangıç basıncı: 6.20 Bar
[12:00] Ara ölçüm:         6.20 Bar (Δ 0.00)
[24:00] Final ölçüm:       6.20 Bar (Δ 0.00) -> PASS
[OK] Duman + nem + eğim testleri %100 onaylandı`,
    checks: ['24 saatlik hidrostatik basınç düşüm testi', 'Atık su sızdırmazlık & duman testi', 'Termal son doğrulama']
  },
  {
    num: 'STAGE 06',
    name: '06_KARNE',
    duration: 'Anında',
    log: `$ imdat passport issue --unit=DAIRE-BSK-2026-042
[OK] Duvar içi X-Ray şeması şifrelenip yüklendi
[OK] Malzeme lot/seri numaraları & garanti bağlandı
[OK] QR etiket üretildi (sigorta kutusu kapağı)
[DONE] Dijital Yapı Karnesi devredilebilir durumda!`,
    checks: ['QR kodlu ömürlük dijital link', 'Satışta yeni ev sahibine devir özelliği', 'Yıllık bakım hatırlatma takvimi']
  }
];

function initPipeline() {
  const track = document.getElementById('pipelineTrack');
  const term = document.getElementById('stageTerminal');
  const checks = document.getElementById('stageChecks');
  const title = document.getElementById('stageDetailTitle');
  if (!track || !term) return;

  let active = 0;

  function render() {
    track.innerHTML = PIPELINE_STAGES.map((s, i) => `
      <button type="button" class="stage-node ${i === active ? 'active' : ''}" data-idx="${i}">
        <div class="stage-num"><span>${s.num}</span><span>✓</span></div>
        <div class="stage-name">${s.name}</div>
      </button>
    `).join('');

    const s = PIPELINE_STAGES[active];
    if (title) title.textContent = `${s.name} — Tahmini Süre: ${s.duration}`;
    term.textContent = s.log;
    if (checks) checks.innerHTML = s.checks.map(c => `<li>${c}</li>`).join('');

    track.querySelectorAll('.stage-node').forEach(btn => {
      btn.addEventListener('click', () => {
        active = Number(btn.dataset.idx);
        render();
      });
    });
  }

  render();
}

/* --------------------------------------------------------------------------
   7. Gallery Filter (for /galeri page)
   -------------------------------------------------------------------------- */
function initGalleryFilter() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-category]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.filter;
      buttons.forEach(b => b.classList.toggle('active', b === btn));
      cards.forEach(card => {
        const match = cat === 'all' || card.dataset.category === cat;
        card.style.display = match ? '' : 'none';
      });
    });
  });
}

/* --------------------------------------------------------------------------
   8. Appointment Form -> Validation + WhatsApp Pre-fill
   -------------------------------------------------------------------------- */
function initAppointmentForm() {
  const form = document.getElementById('appointmentForm');
  const status = document.getElementById('formStatus');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const phone = String(data.get('phone') || '').trim();
    const district = String(data.get('district') || '').trim();
    const service = String(data.get('service') || '').trim();
    const note = String(data.get('note') || '').trim();

    if (!name || !phone) {
      showToast('Lütfen adınız ve telefon numaranızı girin.');
      return;
    }

    const ticket = 'REQ-' + Math.floor(1000 + Math.random() * 9000);
    const msg = `Merhaba İmdat Tesisat,\n\nKeşif Talebi (${ticket})\nAd Soyad: ${name}\nTelefon: ${phone}\nBölge: ${district}\nHizmet: ${service}\nNot: ${note || 'Belirtilmedi'}`;

    if (status) {
      status.classList.add('show');
      status.innerHTML = `
        <strong>✓ Keşif talebiniz oluşturuldu (${ticket})</strong><br>
        Ekibimiz ${district} bölgesinde en kısa sürede dönüş yapacaktır. İsterseniz tek tıkla doğrudan WhatsApp hattına da iletebilirsiniz:<br>
        <a class="btn btn-ok btn-sm" style="margin-top:10px;" target="_blank" rel="noopener" href="${waUrl(msg)}">WhatsApp'ta Gönder (${PHONE_DISPLAY})</a>
      `;
    }
    showToast(`Talep oluşturuldu: ${ticket}`);
    form.reset();
  });
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  initMenu();
  initDiagnostics();
  initPassport();
  initTelemetry();
  initPipeline();
  initGalleryFilter();
  initAppointmentForm();
});
