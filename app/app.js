/* =========================================================
   COATNEWS iOS uygulaması · v2 (Premium Dark)
   Veri: data.js (sitedeki index.html'den derlemede çıkarılır) + Supabase canlı akış.
   Ekranlar: açılış, onboarding, giriş, kayıt, ana sayfa, fırsatlar, sektörler, projeler,
   proje detayı, haber detayı, konum, hesaplama (giriş, yüzey, sistem, sonuç),
   kayıtlılar, profil ve ayarlar, arama, yeni haberler.
   ========================================================= */
(function () {
  "use strict";
  const SUPA_URL = "https://qpwkiauhazpyaywjderc.supabase.co", SUPA_KEY = "sb_publishable_eDv33WBVXDj1bmVkNS3Pxw_-4Cn_iPj";
  const MINSCORE = 50, VERSION = "2.0";
  const NS = window.NPScenes;
  const $ = id => document.getElementById(id);
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const lc = s => String(s || "").toLocaleLowerCase("tr");
  const store = {
    get(k, d) { try { const v = localStorage.getItem("np5_" + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem("np5_" + k, JSON.stringify(v)); } catch (e) { } },
    del(k) { try { localStorage.removeItem("np5_" + k); } catch (e) { } }
  };

  /* ---------- İkonlar (24 px, 2 px çizgi) ---------- */
  const P = {
    kbuild: '<rect x="4" y="3" width="11" height="18" rx="1"/><path d="M15 9h4a1 1 0 0 1 1 1v11M8 7h3M8 11h3M8 15h3M3 21h18"/>',
    khour: '<path d="M7 3h10M7 21h10M8 3c0 5 8 6 8 9s-8 4-8 9M16 3c0 5-8 6-8 9s8 4 8 9"/>',
    kgavel: '<path d="m14 4 6 6M11 7l6 6M12.5 5.5l-5 5 6 6 5-5M10 13l-6 6M3 21h9"/>',
    kcheck: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
    kxcirc: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    shieldchk: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    shieldbar: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="M9 15v-2M12 15v-4M15 15V9"/>',
    s_shirt: '<path d="M8 3 3 6l2 4 3-1v12h8V9l3 1 2-4-5-3a4 4 0 0 1-8 0z"/>',
    s_bed: '<path d="M3 7v12M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.5" r="1.5"/>',
    s_food: '<path d="M6 3v8a2 2 0 0 0 4 0V3M8 3v18M17 3c-2 2-2 6 0 8v10"/>',
    s_gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
    s_car: '<path d="M5 17h14v-4l-2-5H7l-2 5z"/><path d="M5 13h14"/><circle cx="8" cy="17" r="1.6"/><circle cx="16" cy="17" r="1.6"/>',
    s_flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M7 15h10"/>',
    s_leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15zM5 19l7-7"/>',
    s_truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="1.8"/><circle cx="17" cy="18" r="1.8"/>',
    s_bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    s_health: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M12 8v8M8 12h8"/>',
    s_bag: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
    s_chair: '<path d="M6 11V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v6M4 11h16v4H4zM6 15v6M18 15v6"/>',
    s_monitor: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>',
    s_mount: '<path d="M3 20 10 8l4 6 2-3 5 9z"/>',
    s_mega: '<path d="M3 10v4h4l8 5V5L7 10zM18 9a3 3 0 0 1 0 6"/>',
    s_coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9.5c-.5-1-1.5-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.7 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5"/>',
    s_cap: '<path d="m2 9 10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5"/>',
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    news: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 8h10M7 12h10M7 16h6"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
    brief: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    calc: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M8.5 6.5h7M8.5 11h.01M12 11h.01M15.5 11h.01M8.5 14.5h.01M12 14.5h.01M15.5 14.5v3.5M8.5 18h.01M12 18h.01"/>',
    bm: '<path d="M6 3h12v18l-6-4.5L6 21z"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    chev: '<path d="m9 6 6 6-6 6"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', left: '<path d="m15 18-6-6 6-6"/>', down: '<path d="m6 9 6 6 6-6"/>',
    share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/>',
    ext: '<path d="M14 4h6v6M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    eyeoff: '<path d="M3 3l18 18M10.6 5.1A9.7 9.7 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7a9.6 9.6 0 0 0 5.4-1.6M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
    logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    factory: '<path d="M3 21V10l6 4V10l6 4V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h1"/>',
    road: '<path d="M4 21 9 3M20 21 15 3M12 6v2M12 11v2M12 16v3"/>',
    bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    ship: '<path d="M3 17h18l-2.5 4h-13z"/><path d="M5 17V11h14v6M9 11V7h6v4M12 7V3"/>',
    flask: '<path d="M9 3h6M10 3v6L4 19a1.5 1.5 0 0 0 1.3 2h13.4a1.5 1.5 0 0 0 1.3-2L14 9V3"/><path d="M7 15h10"/>',
    building: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3"/>',
    locate: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    doc: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    percent: '<path d="M19 5 5 19"/><circle cx="7" cy="7" r="2.5"/><circle cx="17" cy="17" r="2.5"/>', chart: '<path d="M4 20h16"/><rect x="5" y="12" width="3" height="6" rx="1"/><rect x="10.5" y="8" width="3" height="10" rx="1"/><rect x="16" y="4" width="3" height="14" rx="1"/>',
    folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>', beam: '<path d="M4 5h16M4 19h16M12 5v14"/><path d="M8 5v2M16 5v2M8 17v2M16 17v2"/>', area: '<rect x="5" y="5" width="14" height="14" rx="1"/><path d="M3 5h2M3 19h2M19 3v2M5 3v2M19 19h2M19 21v-2M5 21v-2"/>',
    roller: '<rect x="3" y="3" width="15" height="6" rx="1.5"/><path d="M18 6h2.5v5.5H11V15"/><rect x="9.5" y="15" width="3" height="6" rx="1"/>',
    swap: '<path d="M7 4 3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
    apple: '<path fill="currentColor" stroke="none" d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.9 1.2 1.9 2.6 3.2 2.6 1.3-.1 1.8-.8 3.3-.8 1.6 0 2 .8 3.4.8 1.4 0 2.3-1.3 3.1-2.5 1-1.4 1.4-2.8 1.4-2.9-.1 0-2.7-1-2.7-4.1zM13.9 5c.7-.9 1.2-2 1-3.2-1 0-2.3.7-3 1.6-.7.8-1.2 2-1.1 3.1 1.2.1 2.3-.6 3.1-1.5z"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>'
  };
  const ic = (n, c = "ic") => '<svg class="' + c + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || "") + '</svg>';
  const MARK = (cls = "mark") => '<svg class="' + cls + '" viewBox="0 0 64 64" aria-hidden="true"><defs> <linearGradient id="cnTop" x1="8" y1="6" x2="56" y2="26" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#4DB8FF"/><stop offset="1" stop-color="#8FD6FF"/></linearGradient> <linearGradient id="cnMid" x1="6" y1="24" x2="58" y2="42" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#0066FF"/><stop offset="1" stop-color="#2E8BFF"/></linearGradient> <linearGradient id="cnBot" x1="10" y1="40" x2="54" y2="60" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#123B8C"/><stop offset="1" stop-color="#0B2A66"/></linearGradient> <radialGradient id="cnHi" cx="22" cy="16" r="30" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient> <clipPath id="cnClip"><circle cx="32" cy="32" r="28"/></clipPath> </defs> <g clip-path="url(#cnClip)"> <rect x="0" y="0" width="64" height="64" fill="url(#cnBot)"/> <path d="M0 42C14 30 30 50 64 34V0H0Z" fill="url(#cnMid)"/> <path d="M0 26C16 12 32 32 64 16V0H0Z" fill="url(#cnTop)"/> <path d="M0 26C16 12 32 32 64 16" stroke="#0B1F3B" stroke-width="2.6" fill="none"/> <path d="M0 42C14 30 30 50 64 34" stroke="#0B1F3B" stroke-width="2.6" fill="none"/> <circle cx="32" cy="32" r="28" fill="url(#cnHi)"/> </g></svg>';

  /* ---------- Sektörler (konuya göre) ---------- */
  /* Beş ana segment (haberin seg alanı) */
  const SECTORS = {
    marine: { n: "Marine Coatings", d: "Gemiler, tersaneler, offshore, limanlar ve deniz altyapısı", i: "ship", c: "var(--seg-marine)" },
    prot: { n: "Protective Coatings", d: "Korozyon koruma, çelik yapılar, tanklar, köprüler ve endüstriyel tesisler", i: "factory", c: "var(--seg-prot)" },
    powder: { n: "Powder Coatings", d: "Toz boya teknolojileri, uygulama hatları ve üretim yatırımları", i: "box", c: "var(--seg-powder)" },
    deco: { n: "Decorative Coatings", d: "Mimari boyalar, iç ve dış cephe, renk ve yapı yüzeyleri", i: "drop", c: "var(--seg-deco)" }
  };
  /* 28.12: Energy segmenti Protective'e katıldı; GES (güneş enerjisi) haberleri gösterilmez */
  const GES_RE = /\bGES\b|YEKA GES|güneş enerji|güneş paneli|güneş santral|güneş tarlası|fotovoltaik|photovoltaic|\bsolar\b|\bPV\b|solar park/i;
  const isGES = i => { const t = (i.title || "") + " " + (i.company || ""); return GES_RE.test(t + " " + (i.summary || "")) && !/rüzgar|rüzgâr|offshore wind|haddehane|PET resin/i.test(t) && (i.seg === "energy" || GES_RE.test(t)); };
  const SEC_KEYS = Object.keys(SECTORS);
  /* Segment seçicide fotoğraflı kartlar (Recep'in 26.12 tasarımı) */
  const SEC_CARD = { marine: ["ship", "Gemi, tersane ve offshore kaplamaları"], prot: ["plant", "Korozyon koruma ve endüstriyel tesis kaplamaları"], powder: ["powder", "Toz boya teknolojileri ve endüstriyel uygulamalar"], deco: ["building", "Mimari boyalar ve iç-dış cephe çözümleri"], energy: ["wind", "Enerji santralleri ve altyapı projeleri"] };
  const TOPIC_SECTOR = { rail: "infra", bridge: "infra", tunnel: "infra", road: "infra", water: "infra", airport: "infra", wind: "energy", solar: "energy", grid: "energy", plant: "energy", offshore: "energy", port: "marine", ship: "marine", refinery: "petro", pipeline: "petro", tank: "petro", factory: "industry", steel: "industry", building: "building" };
  const KIND = { tender: "İhale", investment: "Yatırım", finance: "Finansman", deal: "Anlaşma" };
  const PAINT = { marine: "Marine", prot: "Protective", deco: "Decorative", powder: "Toz Boya", energy: "Enerji" };

  /* ---------- Konum: bölgeler, iller, koordinatlar ---------- */
  const REGIONS = [
    ["Marmara", ["İstanbul", "Edirne", "Kırklareli", "Tekirdağ", "Çanakkale", "Kocaeli", "Yalova", "Sakarya", "Bilecik", "Bursa", "Balıkesir"]],
    ["Ege", ["İzmir", "Manisa", "Aydın", "Denizli", "Muğla", "Afyonkarahisar", "Kütahya", "Uşak"]],
    ["Akdeniz", ["Antalya", "Isparta", "Burdur", "Mersin", "Adana", "Hatay", "Osmaniye", "Kahramanmaraş"]],
    ["İç Anadolu", ["Ankara", "Konya", "Karaman", "Aksaray", "Niğde", "Nevşehir", "Kırşehir", "Kırıkkale", "Kayseri", "Sivas", "Yozgat", "Çankırı", "Eskişehir"]],
    ["Karadeniz", ["Zonguldak", "Karabük", "Bartın", "Kastamonu", "Sinop", "Samsun", "Ordu", "Giresun", "Trabzon", "Rize", "Artvin", "Gümüşhane", "Bayburt", "Tokat", "Amasya", "Çorum", "Bolu", "Düzce"]],
    ["Doğu Anadolu", ["Erzurum", "Erzincan", "Kars", "Ardahan", "Iğdır", "Ağrı", "Van", "Muş", "Bitlis", "Bingöl", "Elazığ", "Malatya", "Tunceli", "Hakkari"]],
    ["Güneydoğu Anadolu", ["Gaziantep", "Kilis", "Adıyaman", "Şanlıurfa", "Diyarbakır", "Mardin", "Batman", "Siirt", "Şırnak"]]
  ];
  const GLOBAL = "Global", MINE = ["İstanbul", "Tekirdağ", "Edirne", "Kırklareli"];
  const ALIAS = {
    "İstanbul": ["ibb", "iski", "i̇bb", "i̇ski", "çatalca", "silivri", "arnavutköy", "hadımköy", "beyoğlu", "başakşehir", "bayrampaşa", "esenyurt", "büyükçekmece", "küçükçekmece", "avcılar", "beylikdüzü", "eyüpsultan", "sarıyer", "kağıthane", "şişli", "mecidiyeköy", "fatih", "zeytinburnu", "bakırköy", "bağcılar", "güngören", "esenler", "sultangazi", "gaziosmanpaşa", "kadıköy", "üsküdar", "ataşehir", "ümraniye", "maltepe", "kartal", "pendik", "tuzla", "beykoz", "çekmeköy", "sancaktepe", "sultanbeyli", "şile", "avrupa yakası", "anadolu yakası", "asya yakası", "kuzey demir", "inrail"],
    "Tekirdağ": ["çorlu", "çerkezköy", "kapaklı", "ergene", "velimeşe", "hayrabolu", "malkara", "süleymanpaşa", "marmaraereğlisi", "şarköy", "muratlı", "saray"],
    "Edirne": ["keşan", "uzunköprü", "ipsala", "enez", "havsa", "yenimuhacir"],
    "Kırklareli": ["lüleburgaz", "babaeski", "vize", "pınarhisar", "demirköy"],
    "Kocaeli": ["gebze", "dilovası", "izmit", "i̇zmit", "körfez", "derince", "gölcük", "kartepe", "darıca", "çayırova", "şekerpınar", "başiskele", "uzmar"],
    "Bursa": ["gemlik", "inegöl", "mudanya", "mustafakemalpaşa", "nilüfer", "osmangazi", "orhangazi", "orhaneli"],
    "Balıkesir": ["bandırma", "edremit", "ayvalık", "gönen"], "Çanakkale": ["biga", "lapseki", "gelibolu"], "Sakarya": ["adapazarı", "hendek", "karasu"],
    "İzmir": ["aliağa", "bergama", "torbalı", "kemalpaşa", "menemen", "çiğli", "star rafineri"], "Aydın": ["söke", "kuşadası", "nazilli", "didim", "buharkent", "kuyucak", "çıldır"],
    "Muğla": ["bodrum", "fethiye", "marmaris", "milas", "dalaman"], "Mersin": ["tarsus", "silifke", "erdemli", "akkuyu"], "Hatay": ["iskenderun", "antakya", "dörtyol"],
    "Adana": ["ceyhan", "yumurtalık", "kozan"], "Şanlıurfa": ["birecik", "siverek", "viranşehir"], "Antalya": ["alanya", "manavgat", "kemer", "gazipaşa", "mahmutlar"],
    "Zonguldak": ["çaycuma"], "Kayseri": ["incesu", "melikgazi"], "Konya": ["ılgın", "sarayönü"], "Ankara": ["kahramankazan"], "Kütahya": ["simav"], "Malatya": ["darende"], "Samsun": ["ladik", "havza"], "Eskişehir": ["türasaş"]
  };
  const CITY_REGION = {};
  REGIONS.forEach(([r, cs]) => cs.forEach(c => (CITY_REGION[c] = r)));
  const LTR = "a-zçğıöşüâîû";
  const wordRx = w => new RegExp("(^|[^" + LTR + "])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?![" + LTR + "])");
  const MATCHERS = Object.keys(CITY_REGION).map(c => [c, [lc(c)].concat(ALIAS[c] || []).map(wordRx)]);
  function citiesOf(i) {
    if (i.reg && i.reg !== "tr") return [GLOBAL];
    const t = lc((i.company || "") + " " + i.title + " " + (i.summary || ""));
    const out = [];
    for (const [c, rxs] of MATCHERS) if (rxs.some(rx => rx.test(t))) out.push(c);
    return out;
  }

  /* ---------- Veri ---------- */
  const planned = i => /çed|planlan|mutabakat|hedef|kurulacak|planned|plans|ihale|tender|teklif|halkın görüş/i.test((i.title || "") + " " + (i.summary || "") + " " + (i.company || ""));
  function enrich(i) {
    i._t = NS.topicOf(i); i._s = SECTORS[i.seg] ? i.seg : (i.seg !== "energy" && TOPIC_SECTOR[i._t] === "marine" ? "marine" : "prot"); i._ges = isGES(i); i._c = citiesOf(i); i._p = planned(i);
    i._isProject = i.project === true || i.kind === "investment" || /proje|inşaat|yapım|tesis/i.test(i.company || "");
    tlPrep(i);
    return i;
  }

  /* ---------- Haber çevirisi (Orijinal · Türkçe · English) ----------
     1) Supabase'de kayıtlı çeviri (6 saatlik görev yazar) 2) cihazda anlık çeviri (Google, önbellekli)
     3) sunucu fonksiyonu "translate" 4) olmazsa Google Çeviri bağlantısı. Uydurma metin üretilmez. */
  const LNAME = { tr: "Türkçe", en: "English", vi: "Tiếng Việt", de: "Deutsch", fr: "Français", es: "Español", it: "Italiano", nl: "Nederlands", pt: "Português", pl: "Polski", ro: "Română", bg: "Български", el: "Ελληνικά", ru: "Русский", zh: "中文", ja: "日本語", ko: "한국어", ar: "العربية", no: "Norsk", sv: "Svenska", da: "Dansk", fi: "Suomi", id: "Bahasa Indonesia" };
  function guessLang(t) {
    if (/[ạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹđ]/i.test(t)) return "vi";
    if (/[ğış]|İ/.test(t)) return "tr";
    if (/[äöüß]/i.test(t) && /\b(und|der|die|das|mit|für)\b/i.test(t)) return "de";
    if (/[\u4e00-\u9fff]/.test(t)) return "zh";
    if (/[\u3040-\u30ff]/.test(t)) return "ja";
    if (/[\uac00-\ud7af]/.test(t)) return "ko";
    if (/[\u0400-\u04ff]/.test(t)) return "ru";
    if (/[\u0370-\u03ff]/.test(t)) return "el";
    if (/[\u0600-\u06ff]/.test(t)) return "ar";
    return "";
  }
  function tlPrep(i) {
    if (i._tl) return;
    const L = String(i.lang || "").toLowerCase(), arrow = L.includes("→");
    // "DE→TR": başlık zaten Türkçeye çevrilmiş; orijinal metin elimizde yok
    let o = arrow ? L.split("→")[0].trim() : (i.src_lang || "").toLowerCase().slice(0, 2);
    if (!o) { const g = guessLang((i.title || "") + " " + (i.summary || "")); o = g || L.slice(0, 2) || "tr"; }
    i._tl = { orig: arrow ? "" : o, shown: arrow ? "tr" : o, src: o, t: { [arrow ? "tr" : o]: { title: i.title, summary: i.summary || "" } } };
    if (i.title_tr) i._tl.t.tr = { title: i.title_tr, summary: i.summary_tr || "" };
    if (i.title_en) i._tl.t.en = { title: i.title_en, summary: i.summary_en || "" };
    // Türkçe/İngilizce dışı haberlerde listede de Türkçe başlık gösterilir (çeviri varsa)
    if (o !== "tr" && o !== "en" && !arrow && i._tl.t.tr) { i.title = i._tl.t.tr.title; i.summary = i._tl.t.tr.summary || i.summary; i._tl.shown = "tr"; }
  }
  const TLC = store.get("tlcache", {});
  function tlCached(i, to) { return i._tl.t[to] || TLC[i.id + "|" + to] || null; }
  function tlRemember(i, to, v) {
    i._tl.t[to] = v; TLC[i.id + "|" + to] = v;
    const ks = Object.keys(TLC); if (ks.length > 300) ks.slice(0, ks.length - 300).forEach(k => delete TLC[k]);
    store.set("tlcache", TLC);
  }
  async function gtxClient(text, to) {
    const r = await fetch("https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" + to + "&dt=t&q=" + encodeURIComponent(text));
    if (!r.ok) throw new Error("http " + r.status);
    const d = await r.json(); const t = (d && d[0] || []).map(x => (x && x[0]) || "").join("");
    if (!t) throw new Error("boş"); return { t, src: String(d[2] || "") };
  }
  async function tlFetch(i, to) {
    const hit = tlCached(i, to); if (hit) return hit;
    const base = i._tl.t[i._tl.orig || i._tl.shown], title = base.title, sum = base.summary && base.summary !== base.title ? base.summary : "";
    try {
      const [a, b] = await Promise.all([gtxClient(title, to), sum ? gtxClient(sum, to) : Promise.resolve({ t: "" })]);
      const v = { title: a.t, summary: b.t, auto: true }; tlRemember(i, to, v); return v;
    } catch (e) { }
    try {
      const r = await fetch(SUPA_URL + "/functions/v1/translate", { method: "POST", headers: { "Content-Type": "application/json", apikey: SUPA_KEY }, body: JSON.stringify({ id: String(i.id), to }) });
      if (r.ok) { const d = await r.json(); if (d.title) { const v = { title: d.title, summary: d.summary || "", auto: true }; tlRemember(i, to, v); return v; } }
    } catch (e) { }
    return null;
  }
  function tlDefault(i) {
    const o = i._tl.orig, ui = window.NPLang ? NPLang.get() : "tr", pref = store.get("tlpref", "");
    if (pref === "orig" && o) return o;
    if (pref === "tr" || pref === "en") return pref;
    if (o && o !== "tr" && o !== "en") return ui === "en" ? "en" : "tr"; // diğer diller varsayılan olarak çevrilir
    return i._tl.shown;
  }
  function tlBar(i) {
    const o = i._tl.orig, opts = [];
    if (o) opts.push([o, "<span>Orijinal</span> · " + esc(o.toUpperCase())]);
    ["tr", "en"].forEach(l => { if (l !== o) opts.push([l, l === "tr" ? "Türkçe" : "English"]); });
    return '<div class="tlbar"><span class="tlic">' + ic("globe", "ic xs") + '</span><div class="seg tlseg" role="group" aria-label="Haber dili">' + opts.map(([k, l]) => '<button data-tl="' + esc(k) + '" title="' + esc(k === o ? (LNAME[o] || o.toUpperCase()) : "") + '" aria-pressed="false">' + l + '</button>').join("") + '</div></div>';
  }
  async function tlApply(i, to, remember) {
    const root = document.querySelector('[data-tlroot="' + CSS.escape(String(i.id)) + '"]'); if (!root) return;
    if (remember) store.set("tlpref", to === i._tl.orig ? "orig" : to);
    root.querySelectorAll("[data-tl]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.tl === to)));
    const T = root.querySelector("[data-tltitle]") || (root.dataset.tlhero ? document.querySelector(".dtitle") : null), Sm = root.querySelector("[data-tlsum]"), N = root.querySelector("[data-tlnote]");
    let v = to === i._tl.shown || to === i._tl.orig ? i._tl.t[to] : tlCached(i, to);
    if (!v) {
      root.classList.add("tlbusy"); N.innerHTML = '<span class="tlspin"></span><span>Çevriliyor…</span>';
      v = await tlFetch(i, to); root.classList.remove("tlbusy");
      const now = root.querySelector('[data-tl][aria-pressed="true"]'); if (!now || now.dataset.tl !== to) return; // kullanıcı bu arada başka dil seçti
      if (!v) {
        N.innerHTML = '<span>Çeviri şu an alınamadı.</span> <a href="https://translate.google.com/translate?sl=auto&tl=' + to + '&u=' + encodeURIComponent(i.url) + '" target="_blank" rel="noopener">Haberi Google Çeviri ile aç</a>';
        return;
      }
    }
    if (T) T.textContent = v.title;
    const sum = v.summary && v.summary !== v.title ? v.summary : "";
    Sm.innerHTML = sum ? esc(sum) : '<span class="muted">Bu haber için kaynakta özet yok. Ayrıntılar için orijinal habere bakın.</span>';
    Sm.lang = to;
    const isOrig = to === i._tl.orig;
    N.innerHTML = isOrig ? (i._tl.orig !== "tr" && i._tl.orig !== "en" ? "Kaynağın kendi dilinde (" + esc(LNAME[i._tl.orig] || i._tl.orig.toUpperCase()) + ")" : "")
      : (to === i._tl.shown && !i._tl.orig) ? "" : "<span>" + (v.auto ? "Otomatik çeviri" : "Çeviri") + "</span>" + (i._tl.orig ? ' · <button class="linkbtn" data-tl="' + esc(i._tl.orig) + '">Orijinali göster</button>' : "");
  }
  /* Gömülü liste artık otomatik güncellenmediği için (28.12) 30 günden eski haberler ve son teklif tarihi geçmiş ihaleler gösterilmez */
  const TODAY = new Date().toISOString().slice(0, 10), SINCE30 = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const fresh = i => (!i.date || String(i.date).slice(0, 10) >= SINCE30) && (!i.deadline || String(i.deadline).slice(0, 10) >= TODAY);
  const RAW = (typeof ITEMS !== "undefined" ? ITEMS : []).filter(i => (+i.score || 0) >= MINSCORE && fresh(i));
  let DATA = RAW.map(enrich);
  const UPD = typeof UPDATED !== "undefined" ? UPDATED : "";
  const pD = d => /^\d{4}-\d{2}-\d{2}/.test(d || "") ? new Date(d.slice(0, 10) + "T12:00:00Z") : null;
  const ts = i => { const x = pD(i.date); return x ? x.getTime() : 0; };
  const byScore = (a, b) => (b.score - a.score) || ((b.star ? 1 : 0) - (a.star ? 1 : 0)) || (ts(b) - ts(a));
  const byDate = (a, b) => (ts(b) - ts(a)) || (b.score - a.score);
  const MONTHS = ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas", "Ara"];
  const fdate = d => { const x = pD(d); return x ? x.getUTCDate() + " " + MONTHS[x.getUTCMonth()] + " " + x.getUTCFullYear() : (d || ""); };
  function rel(d) { const x = pD(d); if (!x) return d || ""; const n = Math.floor((Date.now() - x) / 864e5); if (n <= 0) return "bugün"; if (n === 1) return "dün"; if (n < 14) return n + " gün önce"; return fdate(d); }
  const get = id => DATA.find(i => i.id === id) || IND.find(i => i.id === id);
  const readMin = i => Math.max(1, Math.round(((i.summary || "").split(/\s+/).length + (i.why || "").split(/\s+/).length) / 180) + 1);

  // Supabase canlı akış (son 30 gün, 50+ puan)
  (function live() {
    const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    fetch(SUPA_URL + "/rest/v1/news_items?select=id,seg,reg,lang,kind,star,title,summary,source,date,url,deadline,project,score,company,why,src_lang,title_tr,summary_tr,title_en,summary_en&hidden=eq.false&score=gte." + MINSCORE + "&date=gte." + since + "&order=date.desc&limit=400", { headers: { apikey: SUPA_KEY } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(rows => { try { store.set("cache_live", { t: Date.now(), rows: rows.slice(0, 400) }); } catch (_) { } useLive(rows); })
      .catch(() => { const c = store.get("cache_live", null); if (c && c.rows && c.rows.length) { useLive(c.rows); if (!window.NP_LIVE) setTimeout(() => toast("Çevrimdışı: son indirilen haberler gösteriliyor"), 800); } else if (window.NP_LIVE) useLive(window.NP_LIVE); });
    /* Canlı akış alınamazsa (ör. Claude artifact) sayfaya gömülü son kopya kullanılır */
    function useLive(rows) {
        const urls = new Set(DATA.map(i => i.url)); let n = 0;
        for (const r of rows || []) {
          if (!r.url || urls.has(r.url) || !fresh(r)) continue; urls.add(r.url);
          DATA.push(enrich({ id: String(r.id), seg: r.seg, reg: r.reg, lang: r.lang, kind: r.kind || null, star: !!r.star, score: +r.score, company: r.company || "", why: r.why || "", title: r.title, summary: r.summary || "", source: r.source, date: (r.date || "").slice(0, 10), url: r.url, deadline: r.deadline || null, src_lang: r.src_lang || "", title_tr: r.title_tr || "", summary_tr: r.summary_tr || "", title_en: r.title_en || "", summary_en: r.summary_en || "", project: !!r.project, isNew: (Date.now() - Date.parse(r.date)) < 2 * 864e5 })); n++;
        }
        if (n && ["home", "opps", "projects", "sectors"].includes(cur().name)) render();
    }
  })();

  // Sektör haberleri: fırsat puanından bağımsız genel boya ve kaplama haberleri (ürün, şirket, pazar, regülasyon).
  // Toplayıcının boya filtresinden geçen, proje/ihale olmayan haberler; borsa yorumu ve alakasız içerik ayrıca elenir.
  const IND_JUNK = /\bstock\b|shares?\b|price target|\brating|upgrade|downgrade|overvalued|undervalued|fully valued|valuation|dividend|phantom|earnings call|transcript|investors?\b|hisse|pay al[ıi]m|borsa|temett[üu]|[çc]ekili[şs]|kampanya|kurs(u|lar)?\b|tuval|boyama kitab|sanat|resim|oyuncak|makyaj|\boje\b|sa[çc] boya|kozmetik|\bhair\b|tattoo|d[öo]vme|graffiti|grafiti|mural|kaza(s[ıi]|da)\b|yang[ıi]n [çc][ıi]kt|recall|wall street|analyst|\betf|bargain|fully priced|share price|buyback|notes offering|bond (issue|offering)|earnings|financial results|profit forecast|color of the month|colou?r palette|palette that|at[öo]lye|etkinli[ğk]|badanac[ıi]l[ıi]k|do[ğg]al boya/i;
  const IND_JUNK_SRC = /seeking alpha|yahoo|kalkine|marketscreener|ad hoc news|motley|zacks|simply wall|benzinga|marketbeat|nasdaq|investing|borsatek|foreks|bigpara|barchart|marketwatch|globe and mail|finanzen|fidelity|economic times|^hisse$/i;
  // Bölüme girmek için başlıkta sektör terimi ya da sektör yayını şart; köşe yazıları alınmaz
  const IND_NEED = /coating|paint|antifoul|lacquer|varnish|pigment|resin|primer|kaplama|vernik|astar|toz boya|antikoroz|boya (ve |sekt|sanayi|fabrika|[şs]irket|[üu]retic|pazar|devi|marka|tedarik|bayi)|jotun|hempel|akzo|\bppg\b|sherwin|nippon|kansai|axalta|tikkurila|chugoku|carboline|filli|\bdyo\b|polisan|marshall|betek|permolit|bianca/i;
  const IND_TRADE = /european coatings|american coatings|pci magazine|turkchem|coatings|paint ?& ?panel|riviera/i;
  const IND_OPINION = /\/(yazi|yazilar|yazar|yazarlar|kose-?yazi\w*|kose-?yazarlari|opinion|column|columns|blog)\//i;
  let IND = [];
  (function industryLive() {
    const since = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    fetch(SUPA_URL + "/rest/v1/news_items?select=id,seg,reg,lang,kind,title,summary,source,date,url,src_lang,title_tr,summary_tr,title_en,summary_en&project=eq.false&feed=not.in.(ted,ekap,ilan)&and=(or(kind.is.null,kind.neq.tender),or(hide_reason.is.null,hide_reason.neq.tekrar))&date=gte." + since + "&order=date.desc&limit=200", { headers: { apikey: SUPA_KEY } })
      .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(rows => { try { store.set("cache_ind", { t: Date.now(), rows: rows.slice(0, 200) }); } catch (_) { } useInd(rows); })
      .catch(() => { const c = store.get("cache_ind", null); if (c && c.rows && c.rows.length) useInd(c.rows); else if (window.NP_IND && !IND.length) useInd(window.NP_IND); });
    /* Canlı akış alınamazsa (ör. Claude artifact, çevrimdışı) sayfaya gömülü son kopya kullanılır */
    function useInd(rows) {
        const seenT = new Set(), urls = new Set(DATA.map(i => i.url));
        IND = (rows || []).filter(r => r.url && r.title && !urls.has(r.url) && !IND_JUNK.test(r.title + " " + (r.summary || "")) && !IND_JUNK_SRC.test(r.source || "") && !IND_OPINION.test(r.url) && (IND_TRADE.test(r.source || "") || IND_NEED.test(r.title)))
          .filter(r => { const k = lc(r.title).replace(/[^a-z0-9çğıöşü]+/g, " ").trim().slice(0, 60); if (seenT.has(k)) return false; seenT.add(k); return true; })
          .map(r => enrich({ id: "ind-" + r.id, seg: r.seg, reg: r.reg, lang: r.lang, kind: r.kind || null, title: r.title, summary: r.summary || "", source: r.source || "", date: (r.date || "").slice(0, 10), url: r.url, src_lang: r.src_lang || "", title_tr: r.title_tr || "", summary_tr: r.summary_tr || "", title_en: r.title_en || "", summary_en: r.summary_en || "", project: false, score: 0, company: "", why: "" }));
        if (["home", "sectors", "industry", "news", "saved"].includes(cur().name)) render();
    }
  })();

  /* ---------- Konkordato takibi (Risk) ----------
     Kaynak: konkordato.web.tr (ilan.gov.tr resmî ilanlarından derlenir), günlük toplayıcı: collect-konkordato.
     Haziran 2026 öncesi birkaç kayıt haber kaynaklıdır (src_type = "haber"). */
  let KONK = [], KMAP = new Map();
  const KSEC = { "İnşaat ve Yapı": "İnşaat", "Metal ve Makine": "Metal · Makine", "Kimya ve Plastik": "Kimya · Plastik" };
  function kStage(k) {
    k = k || "";
    if (/Geçici Mühlet|Mühlet Kararı|Başvuru/.test(k)) return ["Geçici mühlet", "#F5A524", "yeni"];
    if (/Uzatılması/.test(k)) return ["Mühlet uzatıldı", "#F76B15", "kesin"];
    if (/Kesin Mühlet/.test(k)) return ["Kesin mühlet", "#F76B15", "kesin"];
    if (/Tasdik/.test(k)) return ["Tasdik edildi", "#30A46C", "tasdik"];
    if (/İflas|Tasfiye|Sıra Cetveli/.test(k)) return ["İflas", "#E5484D", "ret"];
    if (/Reddi/.test(k)) return ["Talep reddedildi", "#E5484D", "ret"];
    if (/Kaldırılması/.test(k)) return ["Mühlet kaldırıldı", "#E5484D", "ret"];
    return [k || "İlan", "#8B8D98", "diger"];
  }
  const kNorm = s => lc(s).replace(/[^a-z0-9çğıöşü]+/g, " ").replace(/\b(anonim|şirketi|şirket|limited|ltd|şti|a ş|aş|sanayi|san|ve|tic|ticaret|dış|iç|ithalat|ihracat|pazarlama|grup|group|holding)\b/g, " ").replace(/\s+/g, " ").trim();
  /* Rozet eşleşmesi için genel kelimeler atılır; ayırt edici iki kelime kalmazsa eşleştirme yapılmaz (yanlış rozet olmasın) */
  const K_GENERIC = /^(türkiye|turkiye|istanbul|ankara|izmir|bursa|kocaeli|konya|adana|antalya|yapı|yapi|inşaat|insaat|metal|makina|makine|mühendislik|muhendislik|proje|enerji|elektrik|endüstri|endustri|otomotiv|plastik|kimya|beton|çelik|celik|demir|taahhüt|taahhut|mimarlık|yatırım|yatirim|gayrimenkul|teknoloji|uluslararası|global|grubu|imalat|üretim|uretim|nakliyat|lojistik|madencilik|tekstil|gıda|gida|turizm|petrol|akaryakıt)$/;
  const kKey = s => { const w = kNorm(s).split(" ").filter(x => x.length >= 3 && !K_GENERIC.test(x)); return w.length >= 2 ? w[0] + " " + w[1] : ""; };
  const kDate = d => { const x = String(d || "").slice(0, 10).split("-"); return x.length === 3 ? x[2] + "." + x[1] + "." + x[0] : (d || ""); };
  /* Listedeki sektörler ve şirket sayıları (filtre çipleri) */
  const kSectors = () => { const m = new Map(); for (const g of kGroups(KONK)) { const k = g.sector || "Diğer"; m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]); };
  /* Son 12 ay listesinde (PDF'in içeriği) arama: şirket, il, sektör, ilan türü/durum, mahkeme, dosya no */
  /* Arama yardımcıları: Türkçe karakter (ı/i, ş/s, ç/c, ğ/g, ö/o, ü/u) ve büyük/küçük harf farkı gözetilmez; her kelime ayrı aranır, hepsi geçmeli */
  const nrm = s => lc(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ı/g, "i").replace(/[^a-z0-9]+/g, " ").trim();
  const qWords = q => nrm(q).split(" ").filter(w => w.length >= 2 || /\d/.test(w));
  const kText = r => r._kx || (r._kx = " " + nrm([r.company, r.il, r.sector, KSEC[r.sector], r.kind, kStage(r.kind)[0], r.court, r.esas, r.source].filter(Boolean).join(" ")) + " ");
  const kSearch = q => { const ws = qWords(q); return ws.length ? KONK.filter(r => { const t = kText(r); return ws.every(w => t.includes(w)); }) : []; };
  /* Şirket bazında grupla: son ilan, ilk ilan, ilan sayısı */
  function kGroups(rows) {
    const g = new Map();
    for (const r of rows) {
      const k = kNorm(r.company) || r.company;
      let o = g.get(k);
      if (!o) { o = { name: r.company, il: r.il, sector: r.sector, court: r.court, items: [] }; g.set(k, o); }
      o.items.push(r); if (!o.il && r.il) o.il = r.il; if (!o.court && r.court) o.court = r.court;
    }
    const out = [...g.values()];
    out.forEach(o => { o.items.sort((a, b) => b.date.localeCompare(a.date)); o.last = o.items[0]; o.first = o.items[o.items.length - 1]; o.st = kStage((o.items.find(x => kStage(x.kind)[2] !== "diger") || o.last).kind); });
    return out.sort((a, b) => b.last.date.localeCompare(a.last.date));
  }
  const kBadge = i => { const k = kKey(i.company || ""); const g = k && KMAP.get(k); return g ? '<span class="tag krz" title="' + esc(g.name + " · " + kStage(g.kind)[0] + " · " + kDate(g.date)) + '">⚠ Konkordato</span>' : ""; };
  (function konkLive() {
    const since = new Date(Date.now() - 366 * 864e5).toISOString().slice(0, 10);
    /* Sunucu tek yanıtta en fazla 1000 satır verir: boş sayfa gelene kadar sayfa sayfa çek (eksik kayıt kalmasın) */
    const url = SUPA_URL + "/rest/v1/konkordato?select=id,company,kind,category,esas,il,sector,court,date,url,src_type,source&date=gte." + since + "&order=date.desc,id.desc";
    const page = off => fetch(url, { headers: { apikey: SUPA_KEY, "Range-Unit": "items", Range: off + "-" + (off + 999) } }).then(r => r.status === 416 ? [] : r.ok ? r.json() : Promise.reject(r.status));
    (async () => { let all = [], off = 0; for (let k = 0; k < 40; k++) { const rows = await page(off); if (!rows.length) break; all = all.concat(rows); off += rows.length; } if (!all.length) throw 0; return all; })()
      .then(rows => { try { store.set("cache_konk", { t: Date.now(), rows }); } catch (_) { } useK(rows); })
      .catch(() => { const c = store.get("cache_konk", null); if (c && c.rows && c.rows.length) useK(c.rows); else if (window.NP_KONK) useK(window.NP_KONK); });
    function useK(rows) {
      KONK = (rows || []).filter(r => r.company && r.date).map(r => Object.assign({}, r, { date: String(r.date).slice(0, 10) }));
      if (KONK.length && !store.get("konk_seen", "")) store.set("konk_seen", KONK[0].date);
      KMAP = new Map(); for (const r of KONK) { const k = kKey(r.company); if (k && !KMAP.has(k)) KMAP.set(k, r); }
      if (typeof cur === "function" && S.stack.length && ["risk", "home", "opps", "projects"].includes(cur().name)) render();
    }
  })();
  /* PDF kütüphanesi yalnızca indirme anında yüklenir (uygulama ve web); artifact'ta sayfaya gömülüdür */
  function loadPdfLib() {
    if (window.jspdf && window.NP_PDF_FONT && window.jspdf.jsPDF.API.autoTable) return Promise.resolve();
    const base = (window.NP_PHOTO_BASE || "photos/").replace(/photos\/?$/, "vendor/");
    const one = f => new Promise((ok, no) => { const sc = document.createElement("script"); sc.src = base + f; sc.onload = ok; sc.onerror = no; document.head.appendChild(sc); });
    return (window.jspdf ? Promise.resolve() : one("jspdf.umd.min.js")).then(() => window.jspdf.jsPDF.API.autoTable ? 0 : one("jspdf.plugin.autotable.min.js")).then(() => window.NP_PDF_FONT ? 0 : one("pdf-font.js"));
  }
  async function konkPdf() {
    if (!KONK.length) return toast("Liste henüz yüklenmedi");
    toast("PDF hazırlanıyor…");
    try { await loadPdfLib(); } catch (_) { return toast("PDF aracı yüklenemedi, bağlantıyı kontrol et"); }
    const { jsPDF } = window.jspdf, doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
    doc.addFileToVFS("DV.ttf", NP_PDF_FONT.r); doc.addFont("DV.ttf", "DV", "normal");
    doc.addFileToVFS("DVB.ttf", NP_PDF_FONT.b); doc.addFont("DVB.ttf", "DV", "bold");
    const gs = kPdfGroups(), src = [].concat(...gs.map(g => g.items)), dates = src.map(r => r.date).sort(), today = new Date().toISOString().slice(0, 10);
    if (!gs.length) return toast("Bu filtrelerle kayıt yok");
    const fl = [S.ksec !== "all" ? S.ksec : "", S.kil !== "all" ? S.kil : "", S.kst !== "all" ? kStage({ yeni: "Geçici Mühlet", kesin: "Kesin Mühlet", tasdik: "Tasdik", ret: "Reddi" }[S.kst])[0] : "", S.kq ? "“" + S.kq + "”" : ""].filter(Boolean);
    const cnt = k => gs.filter(g => g.st[2] === k).length;
    doc.setFont("DV", "bold"); doc.setFontSize(15); doc.setTextColor(11, 37, 69); doc.text("COATNEWS · Konkordato listesi (son 12 ay)" + (fl.length ? " · " + fl.join(" · ") : ""), 12, 14);
    doc.setFont("DV", "normal"); doc.setFontSize(8.5); doc.setTextColor(90, 90, 90);
    doc.text(kDate(dates[0]) + " – " + kDate(dates[dates.length - 1]) + "  ·  " + gs.length + " şirket, " + src.length + " ilan  ·  Geçici mühlet: " + cnt("yeni") + "  ·  Kesin/uzatma: " + cnt("kesin") + "  ·  Tasdik: " + cnt("tasdik") + "  ·  Ret/iflas: " + cnt("ret"), 12, 20);
    doc.text("Kapsam: " + (S.ksec !== "all" ? S.ksec + " sektörü" : "tüm sektörler") + ", " + (S.kil !== "all" ? S.kil : "tüm Türkiye") + (fl.length ? " · Filtre: " + fl.join(", ") : "") + ". Oluşturma: " + kDate(today), 12, 24.5);
    doc.text("Kaynak: konkordato.web.tr (ilan.gov.tr resmî ilanlarından derlenir). Haziran 2026 öncesi kayıtlar haber kaynaklıdır ve eksik olabilir. Güncel durumu resmî ilandan doğrulayın.", 12, 29);
    const body = gs.map((g, k) => [k + 1, g.name, g.il || "—", g.sector || "—", g.st[0], kDate(g.last.date), kDate(g.first.date), g.court || "—", g.items.length]);
    doc.autoTable({
      startY: 33, head: [["#", "Şirket", "İl", "Sektör", "Son durum", "Son ilan", "İlk ilan", "Mahkeme", "İlan"]], body,
      styles: { font: "DV", fontSize: 7.4, cellPadding: 1.5, textColor: [30, 30, 30], lineColor: [225, 228, 235], lineWidth: 0.1 },
      headStyles: { font: "DV", fontStyle: "bold", fillColor: [11, 37, 69], textColor: 255 },
      alternateRowStyles: { fillColor: [246, 248, 252] },
      columnStyles: { 0: { cellWidth: 9 }, 1: { cellWidth: 78 }, 2: { cellWidth: 22 }, 3: { cellWidth: 26 }, 4: { cellWidth: 28 }, 5: { cellWidth: 19 }, 6: { cellWidth: 19 }, 7: { cellWidth: 60 }, 8: { cellWidth: 11, halign: "center" } },
      didDrawCell: c => { if (c.section === "body" && c.column.index === 1) { const g = gs[c.row.index]; if (g && g.last.url) doc.link(c.cell.x, c.cell.y, c.cell.width, c.cell.height, { url: g.last.url }); } },
      didDrawPage: () => { doc.setFont("DV", "normal"); doc.setFontSize(7.5); doc.setTextColor(140, 140, 140); doc.text("COATNEWS · Global Coatings Media · Şirket adına dokununca son ilan açılır · Sayfa " + doc.internal.getNumberOfPages(), 12, 203); }
    });
    const name = "COATNEWS-konkordato-" + (fl.length ? lc(fl.join("-")).replace(/[^a-z0-9çğıöşü]+/g, "-").replace(/^-|-$/g, "") + "-" : "") + today + ".pdf";
    if (window.NPNative && NPNative.savePdf) return NPNative.savePdf(name, doc.output("datauristring").split(",")[1]);
    doc.save(name); toast("PDF indirildi");
  }

  /* ---------- Durum ---------- */
  const S = {
    saved: store.get("saved", []), calcs: store.get("calcs", []), hidden: store.get("hidden", []), loc: new Set(store.get("loc", [])),
    user: store.get("user", null), session: store.get("session", null), onboarded: store.get("onboarded", false),
    notif: Object.assign({ daily: true, tender: true, weekly: false }, store.get("notif", {})),
    stack: [], seg: "all", kind: "all", proj: "all", savedTab: "opps", q: "", iseg: "all", kq: "", kst: "all", ksec: "all", kil: "all", kper: "30", klim: 40, ksort: "new", ksOpen: false, oseg: "all", osort: "new"
  };
  const visible = () => DATA.filter(i => !i._ges && !S.hidden.includes(i._s) && (!S.loc.size || i._c.some(c => S.loc.has(c))));
  const isSaved = id => S.saved.includes(id);
  /* Yerel bildirimleri tercihlere ve kayıtlı ihalelere göre yeniden kur (yalnızca uygulamada) */
  function syncNotifs() {
    if (!window.NPNative) return;
    const tenders = S.saved.map(get).filter(i => i && i.deadline).map(i => ({ id: i.id, title: i.company || i.title, deadline: i.deadline }));
    NPNative.syncNotifs(S.notif, tenders);
  }
  setTimeout(syncNotifs, 4000);
  function toggleSave(id) { S.saved = isSaved(id) ? S.saved.filter(x => x !== id) : [id, ...S.saved]; store.set("saved", S.saved); syncNotifs(); toast(isSaved(id) ? "Kaydedildi" : "Kayıtlardan çıkarıldı"); }
  function toast(t) { const el = $("toast"); el.textContent = t; el.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 1900); }
  const displayName = () => (S.user && S.user.name) || "Misafir";
  const initials = () => { const n = displayName().trim(); if (!S.user) return ic("user", "ic"); return esc(n.split(/\s+/).map(x => x[0]).slice(0, 2).join("").toLocaleUpperCase("tr")); };

  /* ---------- Yönlendirme ---------- */
  const TAB_OF = { home: "home", opps: "sectors", industry: "sectors", news: "home", search: "home", sectors: "sectors", projects: "more", project: "more", risk: "risk", calc: "calc", saved: "more", more: "more" };
  const NO_TAB = ["splash", "onboarding", "login", "signup", "project", "news", "location", "calcSurface", "calcSystem", "calcResult", "profile", "legal", "notifs", "help", "about", "settings", "credits"];
  const cur = () => S.stack[S.stack.length - 1] || { name: "home", p: {} };
  function go(name, p = {}, opt = {}) {
    if (opt.root) S.stack = [];
    else if (opt.replace) S.stack.pop();
    S.stack.push({ name, p, y: 0 });
    render("fwd"); window.scrollTo(0, 0);
  }
  function back() {
    if (S.stack.length > 1) { S.stack.pop(); render("back"); window.scrollTo(0, cur().y || 0); }
    else go("home", {}, { root: true });
  }
  function tab(name) { S.stack = [{ name, p: {} }]; render(); window.scrollTo(0, 0); }

  /* ---------- Ortak bileşenler ---------- */
  /* Kartlarda başlık: arayüz İngilizce ve haberin kayıtlı İngilizce çevirisi varsa o; yoksa kaynağın dili */
  const uiL = () => (window.NPLang ? NPLang.get() : "tr");
  const tT = i => { tlPrep(i); const t = i._tl.t; return uiL() === "en" && i._tl.orig !== "en" && t.en ? t.en.title : i.title; };
  const tS = i => { tlPrep(i); const t = i._tl.t; return uiL() === "en" && i._tl.orig !== "en" && t.en && t.en.summary ? t.en.summary : (i.why || i.summary); };
  const tag = i => '<span class="tag" style="--c:' + SECTORS[i._s].c + '">' + SECTORS[i._s].n + '</span>';
  const bmBtn = (i, cls = "bm") => '<button class="' + cls + '" data-save="' + esc(i.id) + '" aria-pressed="' + isSaved(i.id) + '" aria-label="' + (isSaved(i.id) ? "Kayıttan çıkar" : "Kaydet") + '">' + ic("bm") + '</button>';
  /* Fotoğraf kaynakları (Wikimedia Commons; lisans gereği yazar ve lisans gösterilir, görseller kırpılıp küçültüldü) */
  const PHOTO_CREDITS = [
    ["ship", "CSCL Jupiter bow of the container ship", "Alma Mulalic & Yann Fauché", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:CSCL_Jupiter_bow_of_the_container_ship.JPG", "https://creativecommons.org/licenses/by-sa/3.0/"],
    ["wind", "Offshore wind farms at the Port of Noshiro, at sunset", "掬茶", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Offshore_wind_farms_photographed_at_the_Port_of_Noshiro,_at_sunset_20220728.jpg", "https://creativecommons.org/licenses/by-sa/4.0/"],
    ["tank", "Refinery Tanks 6", "Carl Young", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Refinery_Tanks_6.jpg", "https://creativecommons.org/licenses/by-sa/4.0/"],
    ["refinery", "Moscow oil refinery", "kishjar? from Moscow, Russia", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Moscow_oil_refinery_(52205614839).jpg", "https://creativecommons.org/licenses/by/2.0/"],
    ["building", "Modern apartment building", "Grant Lemons", "CC0", "https://commons.wikimedia.org/wiki/File:Modern_apartment_building_(Unsplash).jpg", "https://creativecommons.org/publicdomain/zero/1.0/"],
    ["plant", "Combined Cycle Gas Fired Power Plant", "Peoplepoweredbyenergy", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Combined_Cycle_Gas_Fired_Power_Plant.jpg", "https://creativecommons.org/licenses/by-sa/4.0/"],
    ["powder", "Powder Coating Spraying", "Hardcoreraveman", "Kamu malı", "https://commons.wikimedia.org/wiki/File:Powder_Coating_Spraying.JPG", ""],
    ["bridge", "Pavshinsky cable-stayed bridge, Krasnogorsk", "Gennady Grachev", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Pavshinsky_cable-stayed_bridge,_Krasnogorsk_(19187612931).jpg", "https://creativecommons.org/licenses/by/2.0/"]
  ];
  /* Gerçek fotoğraflar (COATNEWS tasarımı): yalnızca haberin konusu fotoğrafla eşleşiyorsa; yoksa konuya göre çizim */
  const PHOTO_OF = { ship: "ship", port: "ship", wind: "wind", offshore: "wind", bridge: "bridge", refinery: "refinery", pipeline: "refinery", building: "building", plant: "plant", tank: "tank" };
  const photoSrc = n => (window.NP_PHOTOS && window.NP_PHOTOS[n]) || ((window.NP_PHOTO_BASE || "photos/") + n + ".jpg");
  const SPRAY = '<svg class="spray" viewBox="0 0 120 64" aria-hidden="true"><defs><linearGradient id="spg" x1="0" x2="1"><stop offset="0" stop-color="#CFE6FF" stop-opacity=".85"/><stop offset="1" stop-color="#CFE6FF" stop-opacity="0"/></linearGradient><linearGradient id="spm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#F1F5FA"/><stop offset="1" stop-color="#8E9CB3"/></linearGradient></defs><path d="M58 18 L118 4 L118 40 Z" fill="url(#spg)"/><rect x="14" y="13" width="40" height="11" rx="5" fill="url(#spm)"/><rect x="50" y="15" width="10" height="7" rx="2" fill="#C9D4E3"/><path d="M20 23 h12 l-3 30 a4 4 0 0 1-4 4 h-2 a3 3 0 0 1-3-4 z" fill="#C9D4E3"/><path d="M34 24 c6 6 6 14 2 20" stroke="#C9D4E3" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="22" y="4" width="8" height="10" rx="2" fill="#AEBBD0"/><circle cx="16" cy="18" r="3" fill="#0066FF"/></svg>';
  const GUN = '<img class="gunimg" src="' + ((window.NP_PHOTOS && window.NP_PHOTOS.spraygun) || ((window.NP_PHOTO_BASE || "photos/") + "spraygun.jpg")) + '" alt="" decoding="async">';
  const photoImg = n => '<img class="scene" src="' + photoSrc(n) + '" alt="" loading="lazy" decoding="async">';
  const photoFor = i => PHOTO_OF[i._t] || (i._t === "factory" && i.seg === "powder" ? "powder" : "");
  /* Ana sayfa segment filtresi: tek düğme, aşağı açılan seçenek listesi */
  const segDropdown = (pool, compact) => {
    const opts = [["all", "Tümü", pool.length, "", ""]].concat(SEC_KEYS.map(k => [k, SECTORS[k].n, pool.filter(i => i._s === k).length, SECTORS[k].i, SECTORS[k].c]));
    const cur0 = opts.find(o => o[0] === S.seg) || opts[0];
    return '<div class="segdd' + (compact ? ' compact' : '') + (S.segOpen ? ' open' : '') + '"><button class="ddbtn" data-act="segDD" aria-expanded="' + !!S.segOpen + '" aria-haspopup="listbox" aria-label="Segment: ' + esc(cur0[1]) + '">' + ic("filter", "ic sm") + (compact ? '<span class="ddl"><b>' + esc(cur0[0] === "all" ? "Tümü" : cur0[1].replace(/ (Coatings|Paints)$/, "")) + ' <span class="n">(' + cur0[2] + ')</span></b></span>' + ic("chev", "ic xs ddchev") : '<span class="ddl"><small>Segment</small><b>' + esc(cur0[1]) + ' <span class="n">' + cur0[2] + '</span></b></span>' + ic("chev", "ic sm ddchev")) + '</button>' +
      (S.segOpen && compact ? '<div class="ddpanel segcards" role="listbox" aria-label="Segment">' +
        opts.slice(1).map(([k, l, n, icn]) => '<button class="sccard' + (n ? '' : ' zero') + '" role="option" aria-selected="' + (S.seg === k) + '" data-seg="' + (S.seg === k ? "all" : k) + '">' + photoImg(SEC_CARD[k][0]) + '<span class="scshade"></span><span class="scic">' + ic(icn) + '</span><span class="sct"><b>' + esc(l) + '</b><small>' + esc(SEC_CARD[k][1]) + '</small></span><span class="scn">' + n + ic("chev", "ic xs") + '</span></button>').join("") + '</div>' : '') +
      (S.segOpen && !compact ? '<div class="ddpanel" role="listbox" aria-label="Segment">' + opts.map(([k, l, n, icn, c]) => '<button class="ddopt' + (n ? '' : ' zero') + '" role="option" aria-selected="' + (S.seg === k) + '" data-seg="' + k + '"><span class="ddi" style="--c:' + (c || 'var(--np-blue-500)') + '">' + (icn ? ic(icn, "ic sm") : (k === "star" ? '★' : ic("layers", "ic sm"))) + '</span><span class="ddt">' + esc(l) + '</span><span class="n">' + n + '</span>' + (S.seg === k ? ic("check", "ic sm ddck") : '<span style="width:18px"></span>') + '</button>').join("") + '</div>' : '') + '</div>';
  };
  const scene = (i, k = "") => { const n = photoFor(i); return n ? photoImg(n) : NS.sceneSVG(i._t, i.id + k); };
  const place = i => i._c[0] === GLOBAL ? "Global" : i._c.length ? i._c.slice(0, 2).join(" · ") : "Türkiye";
  function ncard(i) {
    return '<article class="ncard"><button class="thumb" data-open="' + esc(i.id) + '" aria-label="' + esc(i.company || tT(i)) + '">' + scene(i) + '</button>' +
      '<button class="b" data-open="' + esc(i.id) + '" style="text-align:left">' + '<span>' + tag(i) + kBadge(i) + '</span><h3>' + esc(i.company || tT(i)) + '</h3>' +
      '<span class="meta"><span class="mi">' + ic("pin", "ic xs") + esc(place(i)) + '</span>' + (KIND[i.kind] ? '<span class="sep"></span><span>' + KIND[i.kind] + '</span>' : '') + (i.deadline && String(i.deadline).slice(0, 10) >= TODAY ? '<span class="dlc">Son teklif ' + fdate(String(i.deadline).slice(0, 10)) + '</span>' : '') + '</span>' + srcLine(i) + '</button>' + bmBtn(i) + '</article>';
  }
  /* Kart alt satırı: kaynak ve yayın tarihi ayrı meta bilgi (tam tarih detay ekranında) */
  function srcLine(i) {
    return '<span class="meta srcl">' + (i.source ? '<span class="isrc">' + esc(i.source) + '</span><span class="sep"></span>' : '') + '<time class="mi" datetime="' + esc(i.date || "") + '" title="' + esc(fdate(i.date)) + '">' + ic("calendar", "ic xs") + rel(i.date) + '</time></span>';
  }
  const langTag = i => { const o = i._tl && i._tl.orig, sh = uiL() === "en" && i._tl && i._tl.t.en ? "en" : o; return o && sh !== uiL() ? ' <span class="tag lang" title="Haberin dili">' + esc(o.toUpperCase()) + '</span>' : ''; };
  /* Sektör haberi kartı: puan yerine kaynak ve tarih; dokununca kısa özet ekranı açılır */
  function icard(i) {
    return '<article class="ncard icard"><button class="thumb" data-open="' + esc(i.id) + '" aria-label="' + esc(tT(i)) + '">' + scene(i) + '</button>' +
      '<button class="b" data-open="' + esc(i.id) + '" style="text-align:left"><span>' + tag(i) + langTag(i) + '</span><h3>' + esc(tT(i)) + '</h3>' + srcLine(i) + '</button>' + bmBtn(i) + '</article>';
  }
  const indPool = () => IND.filter(i => !i._ges && !S.hidden.includes(i._s));
  function pcard(i) {
    return '<article class="pcard"><button class="thumb" data-open="' + esc(i.id) + '" aria-label="' + esc(i.company || i.title) + '">' + scene(i) + '</button>' +
      '<button data-open="' + esc(i.id) + '" style="text-align:left;min-width:0"><h3>' + esc(i.company || i.title) + '</h3><span class="meta"><span>' + SECTORS[i._s].n + '</span><span class="sep"></span><time datetime="' + esc(i.date || "") + '">' + rel(i.date) + '</time></span>' +
      '<span class="meta" style="margin-top:4px"><span class="status" style="--st:' + (i._p ? "var(--np-amber-400)" : "var(--np-green-400)") + '">' + (i._p ? "Planlanan" : "Devam Ediyor") + '</span><span class="sep"></span><span>' + esc(place(i)) + '</span></span></button>' + bmBtn(i) + '</article>';
  }
  const empty = (t, s, icon = "search") => '<div class="empty">' + ic(icon) + '<b>' + t + '</b>' + (s || "") + '</div>';
  const nav = (title, right = "", opt = {}) => '<header class="navbar"><div class="navrow">' + (opt.noBack ? "" : '<button class="iconbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button>') + (opt.large ? '<span class="sp"></span>' : '<h1 class="ntitle">' + esc(title) + '</h1>') + (right || (opt.noBack ? "" : '<span style="width:44px"></span>')) + '</div>' + (opt.large ? '<h1 class="ltitle">' + esc(title) + '</h1>' : '') + (opt.extra || "") + '</header>';
  const tabNav = (title, right = "", extra = "") => '<header class="navbar"><div class="navrow">' + (S.stack.length > 1 ? '<button class="iconbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button>' : '<button class="homemark" data-act="goHome" aria-label="Ana Sayfa" style="width:44px">' + MARK() + '</button>') + '<h1 class="ltitle" style="flex:1;margin:0">' + esc(title) + '</h1>' + (right || '<span style="width:44px;flex:0 0 auto"></span>') + '</div>' + extra + '</header>';
  function locLabel() {
    if (!S.loc.size) return "Tüm Türkiye ve Global";
    const full = REGIONS.filter(([, cs]) => cs.every(c => S.loc.has(c))).map(([r]) => r);
    const rest = [...S.loc].filter(c => !full.includes(CITY_REGION[c]));
    const parts = full.concat(rest);
    return parts.length <= 2 ? parts.join(", ") : parts.slice(0, 2).join(", ") + " +" + (parts.length - 2);
  }
  const locBar = () => '<button class="locbar' + (S.loc.size ? " on" : "") + '" data-go="location">' + ic("pin") + '<span><small>Konum</small><b>' + esc(locLabel()) + '</b></span>' + ic("chev", "ic sm") + '</button>';

  const langPill = (st = "") => '<button class="langpill" data-act="lang" aria-label="Dil · Language" style="' + st + '">' + ic("globe", "ic xs") + (window.NPLang && NPLang.get() === "en" ? "EN" : "TR") + ic("chev", "ic xs lpchev") + '</button>';

  /* =========================================================
     EKRANLAR
     ========================================================= */
  const V = {};

  // 1 · Açılış
  V.splash = () => '<div class="splash"><div>' + MARK() + '<h1>COAT<span style="color:var(--np-blue-500)">NEWS</span></h1><p>Global Coatings Media</p><p style="margin-top:14px;font-size:14px;opacity:.8">The Global Voice of the Coatings Industry.</p></div>' +
    '<svg class="swoosh" viewBox="0 0 400 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C120 60 260 70 400 10" stroke="#0066FF" stroke-width="3" fill="none" opacity=".7"/><path d="M0 135 C140 80 260 90 400 40" stroke="#4DB8FF" stroke-width="1.5" fill="none" opacity=".45"/></svg></div>';

  // 2 · Onboarding
  const ONB = [
    { t: "ship", photo: "ship", h: "Boya ve kaplama sektörünün haberleri", p: "Marine, Protective, Powder, Decorative ve Energy segmentlerindeki projeleri ve yatırımları tek yerde takip et." },
    { t: "wind", photo: "wind", h: "Bölgendeki fırsatları ilk sen gör", p: "İl ya da bölge seç; ihaleler, yatırımlar ve finansman haberleri sana göre süzülsün." },
    { t: "steel", photo: "tank", h: "Protective boya hesabı cebinde", p: "Çelik tonajından yüzey alanını, katlardan boya miktarını ve maliyeti saniyeler içinde hesapla." }
  ];
  V.onboarding = p => {
    const k = p.k || 0, o = ONB[k];
    return '<div class="onb"><div class="art">' + photoImg(o.photo) + '' + langPill("position:absolute;left:var(--gutter);top:calc(env(safe-area-inset-top) + 14px);z-index:3") + '<button class="skip" data-act="onbDone">Atla</button></div><div class="txt">' +
      '<div class="dots">' + ONB.map((_, j) => '<i class="' + (j === k ? "on" : "") + '" data-act="onbGo" data-k="' + j + '"></i>').join("") + '</div><h1>' + o.h + '</h1><p class="lead" style="margin:0">' + o.p + '</p><span style="flex:1"></span>' +
      '<button class="btn" data-act="' + (k < ONB.length - 1 ? "onbNext" : "onbDone") + '">' + (k < ONB.length - 1 ? "Devam Et" : "Başlayalım") + '</button></div></div>';
  };

  // 3 · Giriş
  V.login = p => '<div class="auth"><div style="display:flex;align-items:center">' + (S.stack.length > 1 ? '<button class="iconbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button>' : '') + '<span style="flex:1"></span>' + langPill() + '</div>' +
    '<div class="logo">' + MARK() + '<b>COAT<span style="color:var(--np-blue-500)">NEWS</span></b><small>Global Coatings Media</small></div><h1>Hesabına giriş yap</h1>' +
    '<form class="stack" data-form="login" novalidate><label class="field"><span class="sr">E-posta</span><span class="input">' + ic("mail") + '<input type="email" name="email" placeholder="E-posta" autocomplete="email" inputmode="email" required></span></label>' +
    '<label class="field"><span class="sr">Şifre</span><span class="input">' + ic("lock") + '<input type="password" name="password" placeholder="Şifre" autocomplete="current-password" required><button type="button" class="iconbtn" style="width:36px;height:36px" data-act="pwToggle" aria-label="Şifreyi göster">' + ic("eye", "ic sm") + '</button></span></label>' +
    '<div style="display:flex;justify-content:flex-end"><button type="button" class="btn ghost" style="width:auto" data-act="forgot">Şifremi unuttum</button></div>' +
    '<div class="err" id="ferr"></div><button class="btn" type="submit">Giriş Yap</button></form>' +
    '<div class="divider">veya</div><div class="stack"><button class="btn secondary" data-act="guest">Misafir olarak devam et</button></div>' +
    '<p class="foot-note">Hesabın yok mu? <button data-go="signup">Kayıt ol</button></p></div>';

  // 4 · Kayıt
  V.signup = () => '<div class="auth"><button class="iconbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button><h1 style="margin-top:12px">Kayıt ol</h1>' +
    '<form class="stack" data-form="signup" novalidate><label class="field"><span class="sr">Ad soyad</span><span class="input">' + ic("user") + '<input name="name" placeholder="Ad Soyad" autocomplete="name" required></span></label>' +
    '<label class="field"><span class="sr">E-posta</span><span class="input">' + ic("mail") + '<input type="email" name="email" placeholder="E-posta" autocomplete="email" inputmode="email" required></span></label>' +
    '<label class="field"><span class="sr">Şifre</span><span class="input">' + ic("lock") + '<input type="password" name="password" placeholder="Şifre (en az 8 karakter)" autocomplete="new-password" minlength="8" required><button type="button" class="iconbtn" style="width:36px;height:36px" data-act="pwToggle" aria-label="Şifreyi göster">' + ic("eye", "ic sm") + '</button></span></label>' +
    '<label class="check"><input type="checkbox" name="terms" required><span><button type="button" style="color:var(--np-blue-300);font-weight:600" data-go="legal">Kullanım koşulları ve gizlilik politikasını</button> okudum, kabul ediyorum.</span></label>' +
    '<div class="err" id="ferr"></div><button class="btn" type="submit">Kayıt Ol</button></form><p class="foot-note">Zaten hesabın var mı? <button data-back="1">Giriş yap</button></p></div>';

  // 5 · Ana sayfa
  V.home = () => {
    const pool = visible(), list = S.seg === "all" ? pool : pool.filter(i => i._s === S.seg);
    /* Üst alan (27.12, Recep'in seçimi): önce 3 sektör haberi (Türkiye önce), sonra fırsatlar; segment filtresine uyar */
    const ind = indPool().filter(i => S.seg === "all" || i._s === S.seg).sort(byDate);
    const isTRi = i => i.reg === "tr" || (i._tl ? i._tl.orig === "tr" : i.lang === "TR");
    const heroInd = ind.slice().sort((a, b) => (isTRi(b) - isTRi(a)) || byDate(a, b)).slice(0, 3);
    const heroOpp = list.slice().sort(byDate).slice(0, 5 - heroInd.length);
    const hero = heroInd.concat(heroOpp), rest = list.filter(i => !heroOpp.includes(i)).sort(byDate);
    const anyNew = pool.some(i => i.isNew);
    const first = S.user && S.user.name ? esc(String(S.user.name).trim().split(/\s+/)[0]) : "";
    let h = '<header class="hhero"><span class="nhph" aria-hidden="true">' + photoImg("tank") + '</span><div class="nhin"><div class="nhrow">' +
      '<button class="hbrand" data-act="goHome" aria-label="Ana Sayfa">' + MARK() + '<span><b>COAT<span>NEWS</span></b><small>Global Coatings Media</small></span></button><span class="sp"></span>' + langPill() +
      '<button class="nhbtn hob" data-go="notifs" aria-label="Yeni haberler">' + ic("bell") + (anyNew ? '<span class="dot"></span>' : '') + '</button><button class="nhbtn hob hav" data-go="profile" aria-label="Profil">' + (S.user ? initials() : ic("user")) + '</button></div>' +
      '<i class="hacc" aria-hidden="true"></i><h2 class="hgreet">' + (first ? 'Merhaba, ' + first : 'Merhaba') + '</h2><p class="hsub">Bugün boya ve kaplama<br>sektöründe neler oluyor?</p>' +
      '<div class="frow hfrow"><button class="fpill' + (S.loc.size ? " on" : "") + '" data-go="location" aria-label="Konum: ' + esc(locLabel()) + '">' + ic("pin", "ic sm") + '<b>' + esc(S.loc.size ? locLabel() : "Türkiye + Global") + '</b>' + ic("down", "ic sm hchev") + '</button>' + segDropdown(pool, true) + '</div></div></header><main class="wrap hmain">';
    if (!list.length && !ind.length) return h + empty("Bu filtrede haber yok", "Konumu ya da filtreyi değiştir.") + '</main>';
    h += '<section class="hero" aria-roledescription="carousel" aria-label="Öne çıkanlar"><div class="track" id="herotrack">' + hero.map(i => { const sec = heroInd.includes(i); return '<button class="slide" data-open="' + esc(i.id) + '">' + scene(i, "h") + '<span class="repimg">Temsili görsel</span>' + '<div class="cap"><span>' + (sec ? '<span class="tag kindtag">Sektör Haberi</span> ' : '<span class="tag kindtag opp">Fırsat</span> ') +  tag(i) + '</span><h3>' + esc(sec ? tT(i) : (i.company || tT(i))) + '</h3>' + (sec ? '<span class="hsrc">' + esc(i.source || "") + ' · ' + rel(i.date) + '</span>' : '<p>' + esc(tS(i)) + '</p>') + '</div><span class="go" aria-hidden="true">' + ic("chev", "ic sm") + '</span></button>'; }).join("") + '</div><div class="dots">' + hero.map((_, k) => '<i class="' + (k ? "" : "on") + '"></i>').join("") + '</div></section>';
    h += '<button class="hcalc" data-tab="calc" aria-label="Boya Hesapla"><span class="hcart">' + GUN + '</span><span class="hct"><i class="hacc"></i><b>Hesapla</b><small>Protective boya sarfiyatı ve maliyeti</small></span><span class="hcgo">' + ic("chev", "ic") + '</span></button>';
    h += '<button class="nband hopp" data-go="opps" aria-label="Güncel fırsatların tümünü gör"><span class="nbp">' + photoImg("bridge") + '</span><span class="nbi">' + ic("chart") + '</span><span class="nbt"><b>Güncel Fırsatlar</b><small>Yatırım, ihale ve proje fırsatları</small></span><span class="hcirc">' + ic("chev", "ic sm") + '</span></button>';
    if (ind.length) h += '<div class="hsec"><h2><i class="hacc"></i>Sektör Haberleri</h2><button data-go="industry">Tümü ' + ic("chev", "ic xs") + '</button></div><div class="hscroll">' + ind.slice(0, 10).map(i => '<button class="hic" data-open="' + esc(i.id) + '"><span class="ph">' + scene(i, "s") + '</span><span class="b"><span>' + tag(i) + langTag(i) + '</span><b>' + esc(tT(i)) + '</b><small>' + esc(i.source || "") + ' · ' + rel(i.date) + '</small></span></button>').join("") + '</div>';
    h += '<p class="foot">Son güncelleme: ' + esc(UPD) + '</p></main>';
    return h;
  };

  // 6 · Güncel fırsatlar
  /* Güncel Fırsatlar: segment, konum, tür ve sıralama filtreleri */
  const dlOf = i => i.deadline ? String(i.deadline).slice(0, 10) : "";
  const oSortF = (a, b) => {
    if (S.osort === "dl") { const x = dlOf(a), y = dlOf(b), t = new Date().toISOString().slice(0, 10), fx = x && x >= t, fy = y && y >= t; return (fy - fx) || (fx && fy ? x.localeCompare(y) : 0) || byDate(a, b); }
    if (S.osort === "az") return (a.company || a.title).localeCompare(b.company || b.title, "tr");
    return byDate(a, b);
  };
  const O_SORT = { new: "En yeni", dl: "Son teklif tarihi yakın", az: "Ada göre (A–Z)" };
  V.opps = p => {
    const seg = p.sector || S.oseg, base = visible(), pool = seg === "all" ? base : base.filter(i => i._s === seg);
    const list = (S.kind === "all" ? pool : pool.filter(i => i.kind === S.kind)).sort(oSortF);
    const title = p.sector ? SECTORS[p.sector].n : "Güncel Fırsatlar";
    const kinds = ["all", "tender", "investment", "finance", "deal"].filter(k => k === "all" || pool.some(i => i.kind === k));
    const fon = (S.oseg !== "all" && !p.sector ? 1 : 0) + (S.kind !== "all" ? 1 : 0) + (S.loc.size ? 1 : 0) + (S.osort !== "new" ? 1 : 0);
    const fb = (a, icn, l, v, on, clr) => '<button class="kfb' + (on ? ' on' : '') + '" data-act="' + a + '">' + ic(icn) + '<span><small>' + l + '</small><b>' + esc(v) + '</b></span>' + (on && clr ? '<i class="kx" data-act="' + clr + '" aria-label="' + l + ' filtresini kaldır">✕</i>' : ic("down", "ic sm kdd")) + '</button>';
    const bar = '<div class="ofilters' + (p.sector ? ' one' : '') + '">' +
      (p.sector ? '' : fb("oSegSheet", "layers", "Segment", seg === "all" ? "Tümü" : SECTORS[seg].n.replace(/ (Coatings|Paints)$/, ""), seg !== "all", "oSegClr")) +
      fb("oLoc", "pin", "Konum", S.loc.size ? locLabel() : "Türkiye + Global", !!S.loc.size, "locNoneO") +
'</div>' +
      '<div class="chips ochips">' + kinds.map(k => '<button class="chip" data-kind="' + k + '" aria-pressed="' + (S.kind === k) + '">' + (k === "all" ? "Tümü" : KIND[k]) + ' <span class="n">' + (k === "all" ? pool.length : pool.filter(i => i.kind === k).length) + '</span></button>').join("") + '</div>' +
      '<div class="ocount"><b>' + list.length + ' fırsat</b>' + (fon ? '<button class="linkbtn" data-act="oClear">Temizle</button>' : '') + '<span class="sp" style="flex:1"></span><button class="osort' + (S.osort !== "new" ? ' on' : '') + '" data-act="oSortSheet">' + ic("sliders", "ic xs") + '<span>' + O_SORT[S.osort] + '</span>' + ic("down", "ic xs") + '</button></div>';
    return nav(title, '<button class="iconbtn" data-go="search" aria-label="Ara">' + ic("search") + '</button>') +
      '<main class="wrap">' + bar + '<div class="list">' + (list.length ? list.map(ncard).join("") : empty("Bu filtrede fırsat yok", fon ? '<button class="btn secondary" style="margin-top:12px;width:auto;padding:0 18px" data-act="oClear">Filtreleri temizle</button>' : "")) + '</div></main>';
  };

  // 7 · Haberler (31.12 tasarımı): Fırsat Haberleri (segment kartları) | Sektör Haberleri (liste)
  const NEWS_SUB = { marine: "Gemiler, tersaneler, offshore, limanlar", prot: "Korozyon koruma, çelik yapılar, tanklar, köprüler", powder: "Toz boya teknolojileri, uygulama hatları", deco: "Mimari boyalar, iç ve dış cephe, renk" };
  const NEWS_PH = { marine: "ship", prot: "bridge", powder: "powder", deco: "building" };
  V.sectors = () => {
    const pool = visible(), ind = indPool().sort(byDate), t = S.ntab || "opp", anyNew = pool.some(i => i.isNew);
    let h = '<header class="nhero"><span class="nhph" aria-hidden="true">' + photoImg("tank") + '</span><div class="nhin"><div class="nhrow">' + (S.stack.length > 1 ? '<button class="nhbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button>' : '') +
      '<button class="hbrand" data-act="goHome" aria-label="Ana Sayfa">' + MARK() + '<span><b>COAT<span>NEWS</span></b><small>Global Coatings Media</small></span></button><span class="sp"></span>' +
      '<button class="nhbtn hob" data-go="search" aria-label="Ara">' + ic("search") + '</button><button class="nhbtn hob" data-go="notifs" aria-label="Yeni haberler">' + ic("bell") + (anyNew ? '<span class="dot"></span>' : '') + '</button><button class="nhbtn hob hav" data-go="profile" aria-label="Profil">' + (S.user ? initials() : ic("user")) + '</button></div>' +
      '<h1 class="nht">Haberler</h1><p class="nhs">Sektör gelişmeleri, yatırımlar ve ihale fırsatları</p>' +
      '<div class="ntabs" role="tablist">' + [["opp", "s_mega", "Fırsat Haberleri"], ["ind", "news", "Sektör Haberleri"]].map(([k, icn, l]) => '<button role="tab" data-act="ntab" data-v="' + k + '" aria-selected="' + (t === k) + '">' + ic(icn) + l + '</button>').join("") + '</div></div></header><main class="wrap nmain">';
    if (t === "opp") {
      h += '<div class="nsegs">' + SEC_KEYS.map(k => { const s2 = SECTORS[k], c = pool.filter(i => i._s === k).length;
        return '<button class="nseg nseg-' + k + '" style="--c:' + s2.c + '" data-sector="' + k + '" aria-label="' + s2.n + ': ' + c + ' fırsat"><span class="nsi">' + ic(s2.i) + '</span><span class="nst"><b>' + s2.n.replace(" ", "<br>") + '</b><small>' + NEWS_SUB[k] + '</small></span><span class="nsp">' + photoImg(NEWS_PH[k]) + '</span><span class="nsn">' + c + ic("chev", "ic sm") + '</span></button>'; }).join("") + '</div>';
    } else {
      const list = ind;
      h += '<p class="ncount">' + ind.length + ' haber · son 30 gün</p>' +
        '<div class="list nlist">' + (list.length ? list.map(icard).join("") : empty("Bu filtrede sektör haberi yok", "", "news")) + '</div><p class="foot">Son 30 gün · kaynağa gitmek için habere dokun</p>';
    }
    return h + '</main>';
  };
  /* Bölüm başlığı bandı (27.12 tasarımı): ikon · başlık + açıklama · fotoğraf · Tümü */
  function secBand(icn, title, sub, photo, go) {
    const inner = photoImg(photo) + '<span class="sbshade"></span><span class="scic">' + ic(icn) + '</span><span class="sct"><b>' + title + '</b><small>' + sub + '</small></span>' + (go ? '<span class="sbmore">Tümü ' + ic("chev", "ic xs") + '</span>' : '');
    return '<h2 class="secband-h">' + (go ? '<button class="secband" data-go="' + go + '" aria-label="' + title + ': tümünü gör">' + inner + '</button>' : '<span class="secband">' + inner + '</span>') + '</h2>';
  }
  function industrySection(ind, n = 6) {
    return secBand("doc", "Sektör Haberleri", "Boya ve kaplama dünyasından gelişmeler", "tank", ind.length > n ? "industry" : "") +
      '<div class="list">' + (ind.length ? ind.slice(0, n).map(icard).join("") : empty("Sektör haberleri yükleniyor", "Bağlantı yoksa birazdan tekrar dene.", "news")) + '</div>';
  }

  // 7b · Sektör haberleri (tam liste)
  V.industry = () => {
    const list = indPool().sort(byDate);
    return nav("Sektör Haberleri", '<button class="iconbtn" data-go="search" aria-label="Ara">' + ic("search") + '</button>') +
      '<main class="wrap"><div class="list nlist">' + (list.length ? list.map(icard).join("") : empty("Sektör haberi yok", "", "news")) + '</div><p class="foot">Son 30 gün · kaynağa gitmek için habere dokun</p></main>';
  };


  // 8b · Risk: konkordato ilanları — dönem (30 gün / 12 ay), aşama, sektör, il, arama; şirkete dokununca geçmişi açılır
  const K_MON = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz", "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"];
  const kDaysAgo = d => Math.floor((Date.now() - new Date(d + "T12:00:00").getTime()) / 864e5);
  const kWhen = d => { const n = kDaysAgo(d); return n <= 0 ? "Bugün" : n === 1 ? "Dün" : n < 7 ? n + " gün önce" : kDate(d); };
  const kBucket = d => { const n = kDaysAgo(d); if (n <= 0) return "Bugün"; if (n === 1) return "Dün"; if (n < 7) return "Bu hafta"; if (n < 30) return "Son 30 gün"; const x = d.split("-"); return K_MON[+x[1] - 1] + " " + x[0]; };
  const kFiltOn = () => (S.ksec !== "all" ? 1 : 0) + (S.kil !== "all" ? 1 : 0) + (S.kst !== "all" ? 1 : 0) + (S.kq ? 1 : 0);
  /* Filtrelenmiş ilanlar → şirket grupları. per: "30" | "365"; arama varsa her zaman 12 ay */
  function kPool(per, noStage) {
    const q = lc(S.kq).trim(), d30 = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
    let rows = q ? kSearch(q) : per === "30" ? KONK.filter(r => r.date >= d30) : KONK;
    if (S.ksec !== "all") rows = rows.filter(r => (r.sector || "Diğer") === S.ksec);
    if (S.kil !== "all") rows = rows.filter(r => (r.il || "Belirtilmemiş") === S.kil);
    const gs = kGroups(rows);
    return noStage || S.kst === "all" ? gs : gs.filter(g => g.st[2] === S.kst);
  }
  let KLAST = [];
  const K_SECIC = { "Tekstil ve Hazır Giyim": "s_shirt", "Turizm ve Konaklama": "s_bed", "Gıda ve İçecek": "s_food", "Metal ve Makine": "s_gear", "Otomotiv": "s_car", "Kimya ve Plastik": "s_flask", "Tarım ve Hayvancılık": "s_leaf", "Lojistik ve Taşımacılık": "s_truck", "Enerji": "s_bolt", "Sağlık": "s_health", "Perakende ve Ticaret": "s_bag", "Mobilya ve Orman Ürünleri": "s_chair", "Bilişim ve Teknoloji": "s_monitor", "Madencilik": "s_mount", "Medya ve Reklam": "s_mega", "Finans ve Sigorta": "s_coin", "Eğitim": "s_cap", "Hizmet": "brief", "İnşaat ve Yapı": "kbuild" };
  const kSort = gs => S.ksort === "az" ? gs.slice().sort((a, b) => a.name.localeCompare(b.name, "tr")) : S.ksort === "cnt" ? gs.slice().sort((a, b) => b.items.length - a.items.length || b.last.date.localeCompare(a.last.date)) : gs;
  function kCard(g, k) {
    const [st, c] = g.st, r = g.last, n = g.items.length;
    return '<button class="kc" style="--kc:' + c + '" data-act="kOpen" data-k="' + k + '"><span class="top"><span class="st">' + esc(st) + '</span><span class="when">' + kWhen(r.date) + '</span></span>' +
      '<h3>' + esc(g.name) + '</h3><span class="m"><span class="sec">' + ic(K_SECIC[g.sector] || "layers", "ic sm") + esc(g.sector || "Sektör belirtilmemiş") + '</span>' + (g.il ? '<i class="dv"></i><span>' + ic("pin", "ic sm") + esc(g.il) + '</span>' : '') + '</span>' +
      '<span class="kf"><span>' + (g.court ? ic("kgavel", "ic sm") + esc(g.court) : r.src_type === "haber" ? ic("news", "ic sm") + esc((r.source || "Haber") + " · haber kaynağı") : '') + '</span><span class="more">' + (n > 1 ? n + ' ilan · ' : '') + 'Ayrıntı ›</span></span></button>';
  }
  function kList() {
    if (!KONK.length) return empty("Konkordato listesi yükleniyor", "Bağlantı yoksa birazdan tekrar dene.", "shield");
    const gs = KLAST = kSort(kPool(S.kq ? "365" : S.kper));
    if (!gs.length) return empty(S.kq ? "Bu aramayla son 12 ayda kayıt yok" : "Bu filtrelerle kayıt yok", kFiltOn() ? '<button class="btn secondary" style="margin-top:12px;width:auto;padding:0 18px" data-act="kClear">Filtreleri temizle</button>' : "", "shield");
    let h = gs.slice(0, S.klim).map(kCard).join("");
    if (gs.length > S.klim) h += '<button class="btn secondary kmore" data-act="kMore">Daha fazla göster · ' + (gs.length - S.klim) + ' firma daha</button>';
    return h;
  }
  function kDetail(g) {
    const [st, c] = g.st;
    const tl = g.items.map(r => { const s2 = kStage(r.kind); return '<a class="ktl" href="' + esc(r.url) + '" target="_blank" rel="noopener"><i style="background:' + s2[1] + '"></i><span><b>' + esc(r.kind || "İlan") + '</b><small>' + kDate(r.date) + (r.esas ? ' · ' + esc(r.esas) : '') + (r.src_type === "haber" ? ' · ' + esc(r.source || "Haber") : '') + '</small></span>' + ic("chev", "ic sm") + '</a>'; }).join("");
    return '<div class="kdet" style="--kc:' + c + '"><span class="st">' + esc(st) + '</span><h2>' + esc(g.name) + '</h2>' +
      '<dl><dt>Sektör</dt><dd>' + esc(g.sector || "Belirtilmemiş") + '</dd><dt>İl</dt><dd>' + esc(g.il || "Belirtilmemiş") + '</dd><dt>Mahkeme</dt><dd>' + esc(g.court || "İlanda belirtilir") + '</dd><dt>İlk ilan</dt><dd>' + kDate(g.first.date) + '</dd><dt>Son ilan</dt><dd>' + kDate(g.last.date) + '</dd></dl>' +
      '<p class="hint kmean">' + esc(K_MEAN[g.st[2]] || "") + '</p><h3 class="kday" style="margin-top:14px">İlan geçmişi · ' + g.items.length + '</h3><div class="ktls">' + tl + '</div>' +
      '<div class="btnrow" style="margin-top:14px"><a class="btn" href="' + esc(g.last.url) + '" target="_blank" rel="noopener">' + (g.last.src_type === "haber" ? "Haberi aç" : "Resmî ilanı aç") + '</a><button class="btn secondary" data-act="kShare">' + ic("share", "ic sm") + 'Paylaş</button></div>' +
      '<p class="hint" style="margin-top:10px">Karar vermeden önce güncel durumu resmî ilandan kontrol et.</p></div>';
  }
  const K_MEAN = {
    yeni: "Geçici mühlet: 3 ay sürer, en fazla 2 ay uzatılabilir. Bu sürede şirkete icra takibi yapılamaz, başlamış takipler durur. Alacaklılar ilandan sonra 7 gün içinde itiraz edebilir.",
    kesin: "Kesin mühlet: 1 yıl sürer, 6 aya kadar uzatılabilir. Komiser denetiminde borç yapılandırma planı hazırlanır; icra takipleri durmaya devam eder.",
    tasdik: "Tasdik: Mahkeme konkordato projesini onayladı. Borçlar projedeki ödeme planına göre ödenir.",
    ret: "Ret / iflas: Konkordato talebi reddedildi, mühlet kaldırıldı veya iflas kararı verildi. Koruma sona ermiştir.",
    diger: "Süreçle ilgili bir ilan (duruşma, alacaklılara davet, komiser ataması vb.). Aşama için ilan geçmişine bak."
  };
  /* Yeni ilan uyarısı: son ziyaretten bu yana eklenen ilanlar (zil) */
  const kNew = () => { const seen = store.get("konk_seen", ""); return seen ? KONK.filter(r => r.date > seen) : []; };
  V.risk = () => {
    const per = S.kq ? "365" : S.kper, base = kPool(per, true), n = k => base.filter(g => g.st[2] === k).length;
    const tile = (k, icn, l, v) => '<button class="kt' + (S.kst === k ? ' on' : '') + '" data-act="kst" data-v="' + k + '" aria-pressed="' + (S.kst === k) + '">' + ic(icn) + '<b>' + v + '</b><small>' + l + '</small></button>';
    const fbtn = (a, icn, l, v, clr) => '<button class="kfb' + (v !== "all" ? ' on' : '') + '" data-act="' + a + '">' + ic(icn) + '<span><small>' + l + '</small><b>' + esc(v === "all" ? (l === "Sektör" ? "Tümü" : "Tüm Türkiye") : v) + '</b></span>' + (v !== "all" ? '<i class="kx" data-act="' + clr + '" data-v="all" aria-label="' + l + ' filtresini kaldır">✕</i>' : ic("down", "ic sm kdd")) + '</button>';
    const total = kPool(per).length, pdfN = kPdfGroups().length, fx = (S.kst !== "all" ? 1 : 0) + (S.ksort !== "new" ? 1 : 0), nw = kNew().length;
    return '<header class="khero"><div class="khin"><div class="khrow">' + (S.stack.length > 1 ? '<button class="khbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button>' : '') +
      '<span class="khlogo">' + ic("shieldbar") + '</span><h1>Risk Takibi</h1><button class="khbtn" data-act="kSearchToggle" aria-label="Firma ara" aria-pressed="' + !!(S.ksOpen || S.kq) + '">' + ic("search") + '</button><button class="khbtn" data-act="kBell" aria-label="Yeni ilanlar">' + ic("bell") + (nw ? '<span class="dot"></span>' : '') + '</button></div>' +
      '<div class="kpers" role="group" aria-label="Dönem">' + [["30", "Son 30 Gün"], ["365", "Son 12 Ay"]].map(([k, l]) => '<button data-act="kper" data-v="' + k + '" aria-pressed="' + (per === k) + '">' + l + '</button>').join("") + '</div>' +
      (S.ksOpen || S.kq ? '<label class="search ksearch">' + ic("search") + '<input type="search" placeholder="Firma, il veya mahkeme ara (son 12 ay)" value="' + esc(S.kq) + '" data-kq="1" aria-label="Konkordato listesinde ara"></label>' : '') +
      '<div class="ktiles">' + tile("all", "kbuild", "Firma", base.length) + tile("yeni", "khour", "Geçici Mühlet", n("yeni")) + tile("kesin", "kgavel", "Kesin / Uzatma", n("kesin")) + tile("tasdik", "kcheck", "Tasdik", n("tasdik")) + tile("ret", "kxcirc", "Ret / İflas", n("ret")) + '</div></div></header>' +
      '<main class="wrap kmain"><div class="kfilters">' + fbtn("kSecSheet", "layers", "Sektör", S.ksec, "ksec") + fbtn("kIlSheet", "pin", "İl", S.kil, "kil") + '</div>' +
      '<div class="klh"><h2>Firma Listesi <span>(' + total + ')</span></h2>' + (kFiltOn() ? '<button class="klclr" data-act="kClear">Temizle</button>' : '') + '<button class="klf" data-act="kFilterSheet" aria-label="Aşama ve sıralama">' + ic("sliders") + (fx ? '<span class="n">' + fx + '</span>' : '') + '</button></div>' +
      '<div id="klist" class="klist">' + kList() + '</div>' +
      '<button class="kpdf" data-act="konkPdf">' + ic("doc") + '<span><b>Son 12 ay listesini indir (PDF)</b><small>' + pdfN + ' firma' + (kFiltOn() ? ' · seçili filtrelerle' : '') + ' · aşama, il, mahkeme ve tarihler</small></span>' + ic("arrow", "ic sm") + '</button>' +
      '<p class="foot">Kaynak: ilan.gov.tr resmî ilanları (konkordato.web.tr derlemesi), her gün güncellenir. Haziran 2026 öncesi için resmî arşiv yok; o dönemin kayıtları haberlerden derlenir ve eksik olabilir.</p></main>';
  };
  /* PDF: dönemden bağımsız son 12 ay; sektör, il, aşama ve arama filtreleri uygulanır */
  const kPdfGroups = () => kPool("365");

  // 8 · Projeler
  V.projects = () => {
    const pool = visible().filter(i => i._isProject);
    const run = pool.filter(i => !i._p), plan = pool.filter(i => i._p);
    const list = (S.proj === "run" ? run : S.proj === "plan" ? plan : pool).slice().sort(byDate);
    return tabNav("Projeler", "", '<div class="seg" role="group" aria-label="Durum" style="margin-top:12px">' + [["all", "Tümü", pool.length], ["run", "Devam Eden", run.length], ["plan", "Planlanan", plan.length]].map(([k, l, n]) => '<button data-proj="' + k + '" aria-pressed="' + (S.proj === k) + '">' + l + '<span class="n">' + n + '</span></button>').join("") + '</div>') +
      '<main class="wrap"><div class="list">' + (list.length ? list.map(pcard).join("") : empty("Bu durumda proje yok")) + '</div></main>';
  };

  // 9 · Proje detayı
  V.project = p => {
    const i = get(p.id); if (!i) return nav("Proje") + empty("Proje bulunamadı");
    const t = p.t || "general";
    const heroNav = '<header class="navbar"><div class="navrow"><button class="iconbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button><span class="sp"></span>' + bmBtn(i, "iconbtn") + '<button class="iconbtn" data-share="' + esc(i.id) + '" aria-label="Paylaş">' + ic("share") + '</button></div></header>';
    let h = '<div class="dhero">' + scene(i, "h") + '<span class="repimg">Temsili görsel</span>' + heroNav + '<div class="cap"><span>' + tag(i) + ' <span class="tag soft" style="--c:' + (i._p ? "#FF7A00" : "#00C29E") + '">' + (i._p ? "Planlanan" : "Devam Ediyor") + '</span></span><h1 class="dtitle">' + esc(i.company || i.title) + '</h1></div></div><main class="wrap">';
    h += '<div class="seg" role="tablist" style="margin:6px 0 16px">' + [["general", "Genel"], ["detail", "Detay"], ["docs", "Doküman"]].map(([k, l]) => '<button role="tab" data-ptab="' + k + '" aria-pressed="' + (t === k) + '">' + l + '</button>').join("") + '</div>';
    if (t === "general") {
      h += '<section class="tlwrap" data-tlroot="' + esc(i.id) + '">' + tlBar(i) + '<div class="h-sec" style="margin-top:12px"><h2 style="font-size:var(--fs-title3)">Kısa özet</h2></div><p class="body" data-tlsum>' + (i.summary && i.summary !== i.title ? esc(i.summary) : '<span class="muted">Bu haber için kaynakta özet yok. Ayrıntılar için orijinal habere bakın.</span>') + '</p><p class="tlnote" data-tlnote></p></section><div style="height:12px"></div>';
      setTimeout(() => tlApply(i, tlDefault(i), false), 0);
      h += '<div class="card facts">' + [["pin", "Konum", place(i)], ["clock", "Durum", i._p ? "Planlanan" : "Devam Ediyor"], ["calendar", i.deadline ? "Son teklif tarihi" : i.edate ? "Hedef tarih" : "Yayın tarihi", i.deadline || i.edate || fdate(i.date)], ["brief", "Tür", KIND[i.kind] || "Haber"], ["layers", "Boya segmenti", PAINT[i.seg] || "–"]].map(([ii, l, v]) => '<div class="fact"><span class="fi">' + ic(ii) + '</span><span><small>' + l + '</small><b>' + esc(v) + '</b></span></div>').join("") + '</div>';
      if (i.why) h += '<div class="why" style="margin-top:14px"><div class="h"><span>Neden fırsat</span></div><p>' + esc(i.why) + '</p></div>';
    } else if (t === "detail") {
      h += '<section class="tlwrap" data-tlroot="' + esc(i.id) + '">' + tlBar(i) + '<h2 data-tltitle style="font-size:var(--fs-title3);margin:12px 0 8px">' + esc(i.title) + '</h2><p class="body" data-tlsum>' + esc(i.summary) + '</p><p class="tlnote" data-tlnote></p></section>';
      setTimeout(() => tlApply(i, tlDefault(i), false), 0);
      h += '<div class="card" style="margin-top:16px"><div class="meta">' + ic("doc", "ic xs") + '<span>' + esc(i.source) + '</span><span class="sep"></span><span>' + fdate(i.date) + '</span><span class="sep"></span><span>' + esc(i._tl.orig ? (LNAME[i._tl.orig] || i._tl.orig.toUpperCase()) : (i.lang || "")) + '</span></div></div>';
    } else {
      h += '<div class="rows"><a class="src" href="' + esc(i.url) + '" target="_blank" rel="noopener">' + ic("doc") + '<span class="rt" style="flex:1"><b>' + esc(i.source) + '</b><small class="dim">Orijinal haber · ' + fdate(i.date) + '</small></span>' + ic("ext", "ic sm") + '</a>' +
        (i.also || []).map(a => '<a class="src" href="' + esc(a.url) + '" target="_blank" rel="noopener">' + ic("doc") + '<span class="rt" style="flex:1"><b>' + esc(a.source) + '</b><small class="dim">Diğer kaynak</small></span>' + ic("ext", "ic sm") + '</a>').join("") + '</div>';
    }
    h += '<a class="btn" style="margin-top:18px" href="' + esc(i.url) + '" target="_blank" rel="noopener">Orijinal haberi oku ' + ic("ext", "ic sm") + '</a></main>';
    return h;
  };

  // 10 · Haber detayı
  V.news = p => {
    const i = get(p.id); if (!i) return nav("Haber") + empty("Haber bulunamadı");
    const rel2 = DATA.filter(x => x.id !== i.id && x._s === i._s).sort(byScore).slice(0, 2);
    const heroNav = '<header class="navbar"><div class="navrow"><button class="iconbtn" data-back="1" aria-label="Geri">' + ic("left") + '</button><span class="sp"></span>' + bmBtn(i, "iconbtn") + '<button class="iconbtn" data-share="' + esc(i.id) + '" aria-label="Paylaş">' + ic("share") + '</button></div></header>';
    let h = '<div class="dhero">' + scene(i, "h") + '<span class="repimg">Temsili görsel</span>' + heroNav + '<div class="cap"><span>' + tag(i) + (i.kind ? ' <span class="tag soft" style="--c:#9AD4FF">' + KIND[i.kind] + '</span>' : '') + '</span><h1 class="dtitle">' + esc(i.title) + '</h1><span class="meta">' + ic("calendar", "ic xs") + '<span>' + fdate(i.date) + '</span><span class="sep"></span>' + ic("clock", "ic xs") + '<span>' + readMin(i) + ' dk okuma</span><span class="sep"></span><span>' + esc(i.source) + '</span></span></div></div><main class="wrap">';
    h += '<section class="tlwrap" data-tlhero="1" data-tlroot="' + esc(i.id) + '">' + tlBar(i) + '<div class="h-sec" style="margin-top:14px"><h2 style="font-size:var(--fs-title3)">Kısa özet</h2></div><p class="body" data-tlsum>' + (i.summary && i.summary !== i.title ? esc(i.summary) : '<span class="muted">Bu haber için kaynakta özet yok. Ayrıntılar için orijinal habere bakın.</span>') + '</p><p class="tlnote" data-tlnote></p></section>';
    setTimeout(() => tlApply(i, tlDefault(i), false), 0);
    if (i.why) h += '<div class="why" style="margin-top:18px"><div class="h"><span>Neden fırsat</span></div>' + (i.company ? '<p style="font-weight:700;margin-bottom:6px">' + esc(i.company) + '</p>' : '') + '<p>' + esc(i.why) + '</p></div>';
    h += '<div class="card facts" style="margin-top:14px">' + [["pin", "Konum", place(i)], ["layers", "Segment", SECTORS[i._s].n + " · " + (NS.TOPIC_LABEL[i._t] || "")], ["calendar", i.deadline ? "Son teklif tarihi" : "Yayın tarihi", i.deadline || fdate(i.date)]].map(([ii, l, v]) => '<div class="fact"><span class="fi">' + ic(ii) + '</span><span><small>' + l + '</small><b>' + esc(v) + '</b></span></div>').join("") + '</div>';
    if (rel2.length) h += '<div class="h-sec"><h2 style="font-size:var(--fs-title3)">İlgili haberler</h2></div><div class="related">' + rel2.map(x => '<button class="rel" data-open="' + esc(x.id) + '"><div class="thumb">' + scene(x) + '</div><b>' + esc(x.company || x.title) + '</b></button>').join("") + '</div>';
    h += '<a class="btn" style="margin-top:18px" href="' + esc(i.url) + '" target="_blank" rel="noopener">Orijinal haberi oku ' + ic("ext", "ic sm") + '</a></main>';
    return h;
  };

  // 11 · Konum seçimi
  const REG_PH = { "Marmara": "bridge", "Ege": "wind", "Akdeniz": "ship", "İç Anadolu": "building", "Karadeniz": "plant", "Doğu Anadolu": "refinery", "Güneydoğu Anadolu": "tank" };
  const GLOBE = '<svg class="lglobe" viewBox="0 0 200 200" aria-hidden="true"><defs><radialGradient id="lgg" cx="38%" cy="35%" r="70%"><stop offset="0" stop-color="#1D3E8F"/><stop offset=".7" stop-color="#0A1B47"/><stop offset="1" stop-color="#050E2A"/></radialGradient><radialGradient id="lgr" cx="50%" cy="50%" r="50%"><stop offset=".86" stop-color="#4C9BFF" stop-opacity="0"/><stop offset=".97" stop-color="#7DB6FF" stop-opacity=".9"/><stop offset="1" stop-color="#4C9BFF" stop-opacity="0"/></radialGradient><pattern id="lgd" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r=".9" fill="#FFC86B" opacity=".55"/></pattern><clipPath id="lgc"><circle cx="100" cy="100" r="92"/></clipPath></defs><circle cx="100" cy="100" r="100" fill="url(#lgr)"/><circle cx="100" cy="100" r="92" fill="url(#lgg)"/><g clip-path="url(#lgc)" fill="url(#lgd)"><path d="M58 52c14-8 34-6 44 4 6 6 2 14-6 16-10 2-12 10-6 16 8 8 4 20-8 22-12 2-20-8-28-16-10-10-10-34 4-42z"/><path d="M118 40c18 2 34 14 40 30 4 12-6 18-16 14-8-3-14 2-14 10 0 10-10 14-18 8-8-6-4-18-10-24-6-6-2-20 8-26 3-2 6-12 10-12z"/><path d="M120 120c10-4 24 0 28 10 4 12-4 26-16 30-10 3-18-4-18-14 0-8-4-12 0-18 2-4 3-7 6-8z"/></g><circle cx="100" cy="100" r="92" fill="none" stroke="#9CC8FF" stroke-opacity=".35"/></svg>';
  V.location = p => {
    const d = p.draft || (p.draft = { sel: new Set(S.loc), open: REGIONS.find(([, cs]) => cs.some(c => S.loc.has(c)))?.[0] || null, q: "" });
    const all = DATA.filter(i => !i._ges && !S.hidden.includes(i._s)), cnt = {};
    all.forEach(i => i._c.forEach(c => (cnt[c] = (cnt[c] || 0) + 1)));
    const q = lc(d.q), n = all.filter(i => !d.sel.size || i._c.some(c => d.sel.has(c))).length;
    let h = '<header class="lhero">' + GLOBE + '<div class="nhin"><div class="nhrow"><button class="khbtn lback" data-back="1" aria-label="Geri">' + ic("left") + '</button><span class="sp" style="flex:1"></span><button class="lclr" data-act="locNone">Temizle</button></div>' +
      '<h1 class="lht">Konum</h1><p class="lhs">Haberleri bölge, ülke veya küresel bazda filtrele.</p>' +
      '<label class="search lsearch">' + ic("search") + '<input type="search" placeholder="Konum ara…" value="' + esc(d.q) + '" data-locq="1" aria-label="Konum ara"></label></div></header><main class="wrap lmain" style="padding-bottom:110px">';
    h += '<div class="lgrp"><button class="lrow" data-act="locAll"><span class="lri">' + ic("pin") + '</span><span class="rt"><b>Tüm Türkiye ve Global</b><small>Konum filtresi yok</small></span><span class="cbox' + (d.sel.size ? "" : " on") + '"></span></button>' +
      '<button class="lrow" data-locc="' + GLOBAL + '"><span class="lri">' + ic("globe") + '</span><span class="rt"><b>Global</b><small>Yurt dışı projeler</small></span><span class="cnt">' + (cnt[GLOBAL] || 0) + '</span><span class="cbox' + (d.sel.has(GLOBAL) ? " on" : "") + '"></span></button></div>';
    h += '<h2 class="lsec">Bölgeler <i></i></h2><div class="lgrp">';
    for (const [r, cs] of REGIONS) {
      const list = q ? cs.filter(c => lc(c).includes(q)) : cs; if (!list.length) continue;
      const rc = cs.reduce((s2, c) => s2 + (cnt[c] || 0), 0), selN = cs.filter(c => d.sel.has(c)).length, open = q || d.open === r;
      h += '<div class="lreg"><div class="lrow"><button class="lrt" data-loco="' + r + '" aria-expanded="' + !!open + '"><span class="lth">' + photoImg(REG_PH[r] || "building") + '</span><span class="rt"><b>' + r + '</b><small>' + rc + ' haber' + (selN ? ' · ' + selN + ' il seçili' : '') + '</small></span></button><button class="cbox' + (selN === cs.length ? " on" : selN ? " part" : "") + '" data-locr="' + r + '" aria-label="' + r + ' bölgesinin tümü"></button><button class="lchev" data-loco="' + r + '" aria-label="İlleri göster">' + ic(open ? "down" : "chev", "ic sm") + '</button></div>';
      if (open) h += '<div class="cities">' + list.slice().sort((a, b) => (cnt[b] || 0) - (cnt[a] || 0) || a.localeCompare(b, "tr")).map(c => '<button class="city' + (d.sel.has(c) ? " on" : "") + (cnt[c] ? "" : " zero") + '" data-locc="' + c + '">' + c + (cnt[c] ? '<span>' + cnt[c] + '</span>' : '') + '</button>').join("") + '</div>';
      h += '</div>';
    }
    h += '</div></main><div class="stickybar lbar"><div class="in"><button class="btn lapply" data-act="locApply">' + ic("filter", "ic sm") + '<span>Uygula · ' + n + ' haber</span>' + ic("arrow", "ic sm") + '</button></div></div>';
    return h;
  };

  // Arama
  V.search = () => nav("Arama") + '<main class="wrap"><label class="search">' + ic("search") + '<input id="q" type="search" placeholder="Şirket, şehir, konu veya konkordato ara" value="' + esc(S.q) + '" data-q="1" aria-label="Ara"></label><div class="list" id="res" style="margin-top:14px"></div></main>';
  /* Genel arama: başlık, şirket, özet, "neden fırsat", kaynak, iller, segment, konu ve çevirilerin tamamında arar.
     Seçili segment, gizlenen segmentler ve konum filtresi aramayı kısıtlamaz. */
  const iText = i => i._sx || (i._sx = " " + nrm([i.title, i.company, i.summary, i.why, i.source, i.title_tr, i.summary_tr, i.title_en, i.summary_en, (i._c || []).join(" "), SECTORS[i._s] && SECTORS[i._s].n, PAINT[i._s], NS.TOPIC_LABEL[i._t], KIND[i.kind], i.deadline ? "ihale son teklif" : ""].filter(Boolean).join(" ")) + " ");
  const sHead = i => nrm((i.company || "") + " " + (i.title || "") + " " + (i.title_tr || "") + " " + (i.title_en || ""));
  const sRank = ws => (a, b) => (ws.filter(w => sHead(b).includes(w)).length - ws.filter(w => sHead(a).includes(w)).length) || byDate(a, b);
  function doSearch() {
    const el = $("res"); if (!el) return;
    const ws = qWords(S.q);
    if (!ws.length) { el.innerHTML = '<p class="lead">Haberin başlığından, özetinden ya da içindeki herhangi bir kelimeden ara. Örnek: demiryolu, Tekirdağ, epoksi, tersane, ihale</p>'; return; }
    const m = i => !i._ges && ws.every(w => iText(i).includes(w));
    const opp = DATA.filter(m).sort(sRank(ws)), ind = IND.filter(m).sort(sRank(ws)), kg = kGroups(kSearch(S.q));
    const head = (t, n, extra) => '<div class="h-sec srh"><h2>' + t + ' <span>' + n + '</span></h2>' + (extra || "") + '</div>';
    let h = '<p class="snote">' + ic("filter", "ic xs") + ' Tüm segmentlerde, konum ve filtrelerden bağımsız arandı</p>';
    if (opp.length) h += head("Fırsatlar", opp.length) + '<div class="list">' + opp.slice(0, 60).map(ncard).join("") + '</div>' + (opp.length > 60 ? '<p class="foot">İlk 60 sonuç gösteriliyor · aramayı daralt</p>' : '');
    if (ind.length) h += head("Sektör Haberleri", ind.length) + '<div class="list nlist">' + ind.slice(0, 40).map(icard).join("") + '</div>';
    if (kg.length) h += head("Konkordato listesi", kg.length, '<button class="sbmore2" data-act="kSearchAll">Risk\'te aç ›</button>') + (KLAST = kg, kg.slice(0, 10).map((g, k) => kCard(g, k)).join(""));
    if (!opp.length && !ind.length && !kg.length) h = empty("Sonuç yok", "Farklı bir kelime dene ya da kelime sayısını azalt.");
    el.innerHTML = h;
  }

  // Yeni haberler (zil)
  V.notifs = () => { const l = visible().filter(i => i.isNew).sort(byDate), l2 = l.length ? l : visible().sort(byDate).slice(0, 8); return nav(l.length ? "Yeni Haberler" : "Son Haberler") + '<main class="wrap">' + (l.length ? "" : '<p class="lead" style="margin:0 0 12px">Son 48 saatte yeni haber yok. En son eklenenler:</p>') + '<div class="list">' + l2.map(ncard).join("") + '</div></main>'; };

  /* ---------- 13–16 · Protective hesaplama ----------
     Teorik yayılma (m²/L) = hacimce katı madde (%) × 10 ÷ DFT (µm)
     Pratik yayılma = teorik × (1 − fire %) · Yaş film (µm) = DFT × 100 ÷ katı madde · Maliyet/m² = $/L ÷ pratik yayılma */
  const STEEL = [["Ağır profil", "HEB, HEM, kalın sac", 12], ["Orta profil", "IPE, HEA", 20], ["Hafif profil", "Köşebent, U, boru", 35], ["İnce sac", "Kafes, ince levha", 50]];
  const PROF_IC = [
    '<svg class="pic" viewBox="0 0 40 40" aria-hidden="true"><path d="M8 10h24v5H23v10h9v5H8v-5h9V15H8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    '<svg class="pic" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 11h20v3h-8.5v12H30v3H10v-3h8.5V14H10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    '<svg class="pic" viewBox="0 0 40 40" aria-hidden="true"><path d="M10 10v20h20v-4H14V10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>',
    '<svg class="pic" viewBox="0 0 40 40" aria-hidden="true"><path d="M6 24l12-8 16 0-12 8z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M6 24v3h16l12-8v-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>'];
  const L3 = (n, dft, vs, coats = 1) => ({ n, dft, vs, coats, price: "" });
  let C = store.get("calc", null);
  if (!C || !Array.isArray(C.layers)) C = { mode: "ton", ton: 100, m2t: 20, area: 1000, loss: 30, layers: [L3("Astar", 60, 58), L3("Ara kat", 120, 75), L3("Son kat", 60, 55)] };
  const saveC = () => store.set("calc", C);
  const num = v => { const n = parseFloat(String(v ?? "").replace(",", ".")); return isFinite(n) ? n : 0; };
  const f = (n, d = 1) => (isFinite(n) ? n : 0).toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
  const CUR = { USD: "$", EUR: "€", TRY: "₺" };
  const curOf = (c = C) => CUR[c.cur] ? c.cur : "USD";
  const usd = (n, d = 0, c = C) => { const k = curOf(c); return k === "TRY" ? f(n, d) + " ₺" : CUR[k] + f(n, d); };
  const wftOf = l => { const d = num(l.dft), v = num(l.vs); return d > 0 && v > 0 ? Math.round(d * 100 / v) : ""; };
  const areaOf = (c = C) => c.mode === "ton" ? num(c.ton) * num(c.m2t) : num(c.area);
  function calc(c = C) {
    const A = areaOf(c), L = Math.min(Math.max(num(c.loss), 0), 90) / 100;
    const rows = c.layers.map(l => {
      const dft = num(l.dft), vs = num(l.vs), coats = Math.max(1, Math.round(num(l.coats)) || 1), price = num(l.price);
      const theo = vs > 0 && dft > 0 ? (vs * 10) / dft : 0, prac = theo * (1 - L), liters = prac > 0 ? (A * coats) / prac : 0, lt = theo > 0 ? (A * coats) / theo : 0;
      return { n: l.n, dft, vs, coats, theo, prac, liters, lt, price, wft: wftOf(l), cost: liters * price, cpm: price > 0 && prac > 0 ? (price * coats) / prac : 0, tot: dft * coats };
    });
    const sum = k => rows.reduce((s, r) => s + r[k], 0);
    return { A, L, rows, liters: sum("liters"), lt: sum("lt"), cost: sum("cost"), cpm: sum("cpm"), dft: sum("tot") };
  }
  const stepsBar = n => '<div class="steps" role="list">' + [["calcSurface", "Yüzey Bilgisi"], ["calcSystem", "Sistem"], ["calcResult", "Sonuç"]].map(([k, l], j) => '<button role="listitem" data-step="' + k + '"' + (j === n ? ' aria-current="step"' : '') + ' class="' + (j < n ? "done" : "") + '"><i>' + (j < n ? "✓" : j + 1) + '</i>' + l + '</button>').join("") + '</div>';
  const fin = (k, label, val, unit, attrs = "", cls = "", err = "") => '<label class="field"><span class="lbl">' + label + '</span><span class="input ' + cls + (err ? ' bad' : '') + '"><input inputmode="decimal" ' + attrs + (err ? ' aria-invalid="true"' : '') + ' value="' + esc(String(val ?? "")) + '" placeholder="0"><span class="unit">' + unit + '</span></span>' + (err ? '<span class="err" role="alert">' + esc(err) + '</span>' : '') + '</label>';
  /* Girdi doğrulama: boş, sıfır, negatif, aşırı büyük ve sayı olmayan değerler. Formüller değişmez. */
  const isNum = v => String(v ?? "").trim() !== "" && isFinite(parseFloat(String(v).replace(",", ".")));
  function rng(v, lo, hi, what, opt) {
    if (!isNum(v)) return opt && String(v ?? "").trim() === "" ? "" : what + " için sayı gir";
    const n = num(v); if (n < lo) return what + " en az " + f(lo, lo % 1 ? 1 : 0) + " olmalı"; if (n > hi) return what + " en fazla " + f(hi, 0) + " olabilir"; return "";
  }
  function calcErrs(step, c = C) {
    const e = {};
    const put = (k, m) => { if (m) e[k] = m; };
    if (step === 0 || step === 2) {
      if (c.mode === "ton") { put("ton", rng(c.ton, 0.1, 1e6, "Çelik miktarı")); put("m2t", rng(c.m2t, 1, 200, "Ton başına yüzey")); }
      else put("area", rng(c.area, 1, 1e8, "Yüzey alanı"));
      put("loss", isNum(c.loss) ? rng(c.loss, 0, 90, "Fire oranı") : "Fire oranını gir (kayıp yoksa 0 yaz)");
    }
    if (step === 1 || step === 2) {
      if (!c.layers.length) e.layers = "En az bir kat ekle";
      c.layers.forEach((l, i) => {
        put(i + ".vs", rng(l.vs, 1, 100, "Katı madde")); put(i + ".dft", rng(l.dft, 1, 5000, "DFT"));
        const k = rng(l.coats, 1, 10, "Kat sayısı"); put(i + ".coats", k || (num(l.coats) % 1 ? "Kat sayısı tam sayı olmalı" : ""));
        put(i + ".price", rng(l.price, 0, 1e7, "Birim fiyat", true));
      });
    }
    return e;
  }
  const errOf = k => (cur().p.errs || {})[k] || "";

  const helpBtn = '<button class="iconbtn" data-act="calcHelp" aria-label="Boya hesabı yardımı">' + ic("help") + '</button>';
  V.calc = () => '<header class="chero"><span class="chart" aria-hidden="true">' + GUN + '</span><div class="nhin"><div class="nhrow"><button class="hbrand" data-act="goHome" aria-label="Ana Sayfa">' + MARK() + '<span><b>COAT<span>NEWS</span></b><small>Global Coatings Media</small></span></button><span class="sp" style="flex:1"></span><button class="khbtn" data-act="calcHelp" aria-label="Boya hesabı yardımı">' + ic("help") + '</button></div></div></header>' +
    '<main class="wrap cmain"><p class="eyebrow ceye" lang="en">PROTECTIVE COATINGS <span></span></p><h1 class="cititle">Sarfiyat ve Maliyet Hesaplama</h1><p class="lead">Yüzey, sistem ve kaplama parametrelerine göre boya miktarını ve maliyetini hesapla.</p>' +
    '<section class="cpanel"><h2 class="cph">3 adımda hesap</h2><ol class="csteps">' + [["layers", "Yüzey ve fire", "Alanı m² ya da çelik tonajı olarak gir, uygulama kaybını ekle"], ["roller", "Boya sistemi", "Katları, film kalınlığını, katı maddeyi ve fiyatı yaz"], ["chart", "Sonuç ve rapor", "Litre, ambalaj ve maliyeti gör; kaydet veya paylaş"]].map(([icn, t, d], k) => '<li><span class="cn">' + (k + 1) + '</span><div><b>' + t + '</b><small>' + d + '</small></div>' + ic(icn, "ic sm") + '</li>').join("") + '</ol>' +
    '<button class="btn cstart" data-go="calcSurface">' + ic("calc", "ic sm") + '<span>Hesaplamaya Başla</span>' + ic("arrow", "ic sm") + '</button>' +
    '<button class="csaved" data-act="savedCalcs">' + ic("folder") + '<b>Kayıtlı Hesaplamalarım</b>' + (S.calcs.length ? '<span class="n">' + S.calcs.length + '</span>' : '<small>Henüz yok</small>') + ic("chev", "ic sm") + '</button></section></main>';

  V.calcSurface = () => {
    const ton = C.mode === "ton";
    let h = nav("Boya Hesapla", helpBtn) + '<main class="wrap">' + stepsBar(0) + '<div class="stack" style="margin-top:14px">';
    h += '<div class="sechead"><span>' + ic("layers") + '</span><div><b>Yüzey Bilgisi</b><small>Boyanacak yüzeyin temel bilgilerini gir.</small></div></div>';
    h += '<div class="field"><span class="lbl">Yüzey bilgisini nasıl gireceksin?</span><div class="seg modeseg"><button data-cmode="ton" aria-pressed="' + ton + '">' + ic("beam") + 'Çelik tonajı</button><button data-cmode="area" aria-pressed="' + !ton + '">' + ic("area") + 'Yüzey alanı</button></div><span class="hint">' + (ton ? "Sadece çelik tonajı biliniyorsa kullan; alan, seçtiğin profil katsayısıyla tahmin edilir." : "Proje metrajından boyanacak alan biliniyorsa kullan; en doğru sonucu verir.") + '</span></div>';
    if (ton) {
      h += fin("ton", "Çelik miktarı", C.ton, "ton", 'data-cf="ton"', "big", errOf("ton"));
    } else h += fin("area", "Boyanacak yüzey alanı", C.area, "m²", 'data-cf="area"', "big", errOf("area"));
    h += '<div class="field"><span class="lbl">Uygulama kayıp oranı (fire)</span><span class="input' + (errOf("loss") ? " bad" : "") + '"><input inputmode="decimal" data-cf="loss" value="' + esc(String(C.loss ?? "")) + '" placeholder="30"><span class="unit">%</span></span>' + (errOf("loss") ? '<span class="err" role="alert">' + esc(errOf("loss")) + '</span>' : '') + '<div class="pills" style="margin-top:4px">' + [20, 30, 40, 50].map(v => '<button data-loss="' + v + '" aria-pressed="' + (num(C.loss) === v) + '">' + '%' + v + '</button>').join("") + '</div><span class="hint">Teorik sarfiyata eklenen boya kaybı (püskürtme kaybı, yüzey pürüzlülüğü, profil şekli). Bir kez uygulanır. Başlangıç değeri %30\'dur; kendi saha değerini yazabilirsin.</span></div>';
    if (ton) {
      h += '<div class="field"><span class="lbl lblrow">Profil tipi<button class="iconbtn mini" data-act="calcHelp" aria-label="Profil tipi açıklaması">' + ic("info", "ic sm") + '</button></span><div class="opts">' + STEEL.map(([l, s, v], k) => '<button class="opt prof" data-m2t="' + v + '" aria-pressed="' + (num(C.m2t) === v) + '">' + PROF_IC[k] + '<span><b>' + l + '</b><small>' + s + '</small><em>' + v + ' m²/ton</em></span>' + (num(C.m2t) === v ? '<i class="ok">' + ic("check", "ic xs") + '</i>' : '') + '</button>').join("") + '</div></div>';
      h += fin("m2t", "Ton başına yüzey (elle değiştirilebilir)", C.m2t, "m²/ton", 'data-cf="m2t"', "", errOf("m2t"));
      h += '<div class="infobox">' + ic("info", "ic sm") + '<span>Katsayılar ortalama değerlerdir; gerçek alan profil ölçüsüne göre değişir. Kesin alan için proje metrajını esas al.</span></div>';
      h += '<div class="calcout"><span><small>Hesaplanan yüzey alanı</small><b id="carea">' + f(areaOf(), 0) + ' m²</b></span>' + ic("swap", "ic lg") + '</div>';
    }
    h += '<button class="btn" style="margin-top:8px" data-go="calcSystem">Devam Et ' + ic("arrow", "ic sm") + '</button></div></main>';
    return h;
  };

  V.calcSystem = () => {
    let h = nav("Boya Hesapla") + '<main class="wrap">' + stepsBar(1) + '<p class="lead" style="margin:14px 0 8px">Her boya katı için ürünün teknik föyündeki değerleri gir. Kuru filmi ya da yaş filmi yaz, diğeri otomatik hesaplanır.</p><details class="explain"><summary>' + ic("info", "ic xs") + 'Terimler ne anlama geliyor?</summary><p><b>Hacimce katı madde (%):</b> Teknik föyde “Volume solids”. Boya kuruduktan sonra yüzeyde kalan kısım.</p><p><b>Kuru film (DFT, µm):</b> Kuruduktan sonraki hedef film kalınlığı.</p><p><b>Yaş film (WFT, µm):</b> Uygulama anındaki ıslak kalınlık. WFT = DFT × 100 ÷ katı madde.</p><p>Hazır gelen değerler örnektir; kendi ürününün değerleriyle değiştir.</p></details>' +
      '<div class="field" style="margin:12px 0 14px"><span class="lbl">Para birimi (birim fiyatlar KDV hariç)</span><div class="seg">' + ["USD", "EUR", "TRY"].map(k => '<button data-ccur="' + k + '" aria-pressed="' + (curOf() === k) + '">' + k + ' ' + CUR[k] + '</button>').join("") + '</div></div><div class="stack">' + (errOf("layers") ? '<span class="err" role="alert">' + errOf("layers") + '</span>' : '');
    h += C.layers.map((l, i) => '<section class="layer"><div class="lhead"><span class="lnum">' + (i + 1) + '</span><input class="lname" data-cl="' + i + '.n" value="' + esc(l.n) + '" aria-label="Kat adı"><button class="iconbtn" style="width:36px;height:36px;color:var(--np-grey-500)" data-cdel="' + i + '" aria-label="Katı sil">' + ic("trash", "ic sm") + '</button></div><div class="stack">' +
      '<div class="grid2">' + fin("vs", "Hacimce katı madde", l.vs, "%", 'data-cl="' + i + '.vs"', "", errOf(i + ".vs")) + fin("coats", "Kat sayısı", l.coats, "kat", 'data-cl="' + i + '.coats"', "", errOf(i + ".coats")) + '</div>' +
      '<div class="film">' + fin("dft", "Kuru film (DFT)", l.dft, "µm", 'data-cl="' + i + '.dft"', "", errOf(i + ".dft")) + '<span class="lnk" aria-hidden="true">' + ic("swap", "ic sm") + '</span>' + fin("wft", "Yaş film (WFT)", wftOf(l), "µm", 'data-cl="' + i + '.wft"') + '</div>' +
      fin("price", "Birim fiyat (isteğe bağlı, KDV hariç)", l.price, curOf() + "/L", 'data-cl="' + i + '.price"', "", errOf(i + ".price")) + '</div></section>').join("");
    h += '<button class="addl" data-act="addLayer">' + ic("plus", "ic sm") + 'Kat ekle</button><button class="btn" data-go="calcResult">Hesapla</button></div></main>';
    return h;
  };

  V.calcResult = p => {
    const c = p.calc || C, r = calc(c), bad = calcErrs(2, c), m = (n, d) => usd(n, d, c);
    if (Object.keys(bad).length) return nav("Boya Hesapla") + '<main class="wrap">' + (p.calc ? '' : stepsBar(2)) + '<div class="empty" style="margin-top:24px"><b>Hesap için eksik veya hatalı bilgi var</b><p class="muted">' + esc(Object.values(bad)[0]) + '</p><button class="btn" style="margin-top:14px" data-go="' + (bad.ton || bad.m2t || bad.area || bad.loss ? "calcSurface" : "calcSystem") + '">Düzelt</button></div></main>';
    let h = nav("Boya Hesapla") + '<main class="wrap">' + (p.calc ? '' : stepsBar(2)) + '<section class="result" style="margin-top:16px"><div class="ok"><span>' + ic("check", "ic sm") + '</span>Hesaplama sonucu</div>' +
      '<div class="kpi"><small>Toplam boya miktarı</small><b>' + f(r.liters, 0) + ' L</b></div>' + (r.cost ? '<div class="kpi"><small>Yaklaşık maliyet (' + curOf(c) + ', KDV hariç)</small><b style="font-size:30px">' + m(r.cost) + '</b></div>' : '') +
      '<div class="kpis"><div><small>Yüzey alanı</small><b>' + f(r.A, 0) + ' m²</b></div><div><small>Toplam DFT</small><b>' + f(r.dft, 0) + ' µm</b></div><div><small>' + (r.cpm ? "m² maliyeti" : "Fire") + '</small><b>' + (r.cpm ? m(r.cpm, 2) : "%" + f(r.L * 100, 0)) + '</b></div></div></section>';
    h += '<div class="card breakdown" style="margin-top:12px"><div><span>Teorik miktar (firesiz)</span><b>' + f(r.lt, 0) + ' L</b></div><div><span>Fire payı (%' + f(r.L * 100, 0) + ')</span><b>+' + f(r.liters - r.lt, 0) + ' L</b></div><div class="tot"><span>Fire dahil toplam</span><b>' + f(r.liters, 0) + ' L</b></div></div>';
    h += '<div class="h-sec"><h2 style="font-size:var(--fs-title3)">Kat bazında sarfiyat</h2></div><div class="card lres">' + r.rows.map((x, i) => '<div class="lr"><div class="t"><span>' + (i + 1) + '. ' + esc(x.n || "Kat") + '</span><b>' + f(x.liters, 1) + ' L</b></div><div class="d"><span>' + x.coats + ' × ' + f(x.dft, 0) + ' µm DFT</span><span>WFT ' + (x.wft || "–") + ' µm</span><span>KM %' + f(x.vs, 0) + '</span><span>Pratik ' + f(x.prac, 2) + ' m²/L</span>' + (x.cost ? '<span>' + m(x.cost) + '</span>' : '') + '</div></div>').join("") + '</div>';
    h += '<div class="card" style="margin-top:12px"><div class="meta" style="gap:6px 14px">' + (c.mode === "ton" ? '<span>Çelik: <b class="mv">' + f(num(c.ton), 0) + ' t × ' + f(num(c.m2t), 0) + ' m²/t</b></span>' : '') + '<span>Fire: <b class="mv">%' + f(r.L * 100, 0) + '</b></span><span>Sarfiyat: <b class="mv">' + f(r.A ? r.liters / r.A : 0, 3) + ' L/m²</b></span></div></div>';
    h += '<div class="h-sec"><h2 style="font-size:var(--fs-title3)">Hesap varsayımları</h2></div><ul class="assume">' +
      '<li>Yüzey alanı: ' + (c.mode === "ton" ? 'çelik tonajından tahmin (' + f(num(c.ton), 1) + ' t × ' + f(num(c.m2t), 0) + ' m²/t ortalama katsayı)' : 'girilen metraj (' + f(r.A, 0) + ' m²)') + '</li>' +
      '<li>Fire: %' + f(r.L * 100, 0) + ', pratik yayılmaya bir kez uygulandı</li>' +
      '<li>Katı madde ve DFT değerleri girilen teknik föy değerleridir</li>' +
      (r.cost ? '<li>Fiyatlar ' + curOf(c) + ', KDV hariç, litre başına</li>' : '') +
      '<li>Sonuç litre cinsindendir; kilogram için ürün yoğunluğu gerekir</li></ul>';
    h += '<div class="btnrow" style="margin-top:18px"><button class="btn secondary" data-act="shareCalc">' + ic("share", "ic sm") + 'Paylaş</button>' + (p.calc ? '<button class="btn" data-act="loadCalc">' + ic("edit", "ic sm") + 'Düzenle</button>' : '<button class="btn" data-act="saveCalc">' + ic("bm", "ic sm") + 'Kaydet</button>') + '</div>';
    h += '<p class="formula">Teorik yayılma = katı madde × 10 ÷ DFT · Pratik yayılma = teorik × (1 − fire) · WFT = DFT × 100 ÷ katı madde. Ton başına yüzey profil boyutuna göre değişir; kesin alan için proje metrajını esas al.</p></main>';
    return h;
  };
  function calcText(c = C) {
    const r = calc(c);
    return "COATNEWS · Protective boya hesabı\n" + (c.mode === "ton" ? "Çelik: " + f(num(c.ton), 0) + " ton × " + f(num(c.m2t), 0) + " m²/t = " : "Alan: ") + f(r.A, 0) + " m² · Fire: %" + f(r.L * 100, 0) + "\n" +
      r.rows.map((x, i) => (i + 1) + ". " + (x.n || "Kat") + ": " + x.coats + " × " + f(x.dft, 0) + " µm DFT (WFT " + (x.wft || "–") + " µm, KM %" + f(x.vs, 0) + ") → " + f(x.liters, 0) + " L" + (x.cost ? ", " + usd(x.cost, 0, c) : "")).join("\n") +
      "\nToplam: " + f(r.liters, 0) + " L (teorik " + f(r.lt, 0) + " L + fire) · toplam DFT " + f(r.dft, 0) + " µm" + (r.cost ? "\nMaliyet: " + usd(r.cost, 0, c) + " (" + usd(r.cpm, 2, c) + "/m²) · " + curOf(c) + ", KDV hariç" : "");
  }

  // 17 · Kayıtlılar
  V.saved = () => {
    const items = S.saved.map(get).filter(Boolean), opps = items.filter(i => !i._isProject), projs = items.filter(i => i._isProject), t = S.savedTab;
    let h = tabNav("Kayıtlılar", '', '<div class="seg" style="margin-top:12px">' + [["opps", "Fırsatlar", opps.length], ["projs", "Projeler", projs.length], ["calcs", "Hesaplamalar", S.calcs.length]].map(([k, l, n]) => '<button data-stab="' + k + '" aria-pressed="' + (t === k) + '">' + l + '<span class="n">' + n + '</span></button>').join("") + '</div>') + '<main class="wrap"><div class="list">';
    if (t === "calcs") h += S.calcs.length ? S.calcs.map((c, k) => { const r = calc(c.c); return '<div class="ccalc"><span class="qi">' + ic("roller") + '</span><button style="flex:1;text-align:left;min-width:0" data-act="openCalc" data-k="' + k + '"><b style="display:block;font-size:15px">' + esc(c.name) + '</b><span class="meta" style="margin-top:3px"><span>' + f(r.liters, 0) + ' L</span><span class="sep"></span><span>' + f(r.A, 0) + ' m²</span>' + (r.cost ? '<span class="sep"></span><span>' + usd(r.cost, 0, c.c) + '</span>' : '') + '<span class="sep"></span><span>' + esc(c.d) + '</span></span></button><button class="iconbtn" style="width:36px;height:36px;color:var(--np-grey-500)" data-act="delCalc" data-k="' + k + '" aria-label="Sil">' + ic("trash", "ic sm") + '</button></div>'; }).join("") : empty("Kayıtlı hesap yok", "Hesap sonucunda Kaydet'e dokun.", "calc");
    else { const l = t === "projs" ? projs : opps; h += l.length ? l.map(t === "projs" ? pcard : ncard).join("") : empty("Henüz kayıt yok", "Kartlardaki yer imine dokunarak buraya ekleyebilirsin.", "bm"); }
    return h + '</div></main>';
  };

  // Daha fazla
  V.more = () => tabNav("Daha Fazla") + '<main class="wrap"><button class="phead" data-go="profile" style="width:100%"><span class="avatar">' + initials() + '</span><b>' + esc(displayName()) + '</b><small>' + esc(S.user ? S.user.email || "" : "Profil ve hesap") + '</small></button><div class="rows">' +
    [["brief", "Projeler", "Devam eden ve planlanan projeler", "goProjects"], ["bm", "Kayıtlılar", S.saved.length + " haber · " + S.calcs.length + " hesap", "goSaved"], ["gear", "Uygulama ayarları", "Segmentler ve konum", "goSettings"], ["bell", "Bildirim tercihleri", "Bölge fırsatları, ihaleler", "notifPrefs"], ["globe", "Dil · Language", window.NPLang && NPLang.get() === "en" ? "English" : "Türkçe", "lang"], ["help", "Yardım ve destek", "Sık sorulanlar, iletişim", "goHelp"], ["info", "Hakkında", "Sürüm " + VERSION + ", gizlilik", "goAbout"]].map(([i, t, s2, a]) => '<button class="row" data-act="' + a + '"><span class="ri">' + ic(i) + '</span><span class="rt"><b>' + t + '</b><small>' + s2 + '</small></span>' + ic("chev", "ic sm chev") + '</button>').join("") + '</div></main>';

  // 18 · Profil ve ayarlar
  V.profile = () => {
    const signed = !!S.user;
    return nav("Profil") + '<main class="wrap"><div class="phead"><span class="avatar">' + initials() + '</span><b>' + esc(displayName()) + '</b><small>' + esc(signed ? S.user.email || "" : "Hesabınla giriş yaparak kayıtlarını sakla") + '</small></div>' +
      '<div class="rows">' + [["user", "Profil bilgileri", signed ? "Ad ve e-posta" : "Giriş yap veya kayıt ol", signed ? "editProfile" : "goLogin"], ["bell", "Bildirim tercihleri", "Bölge fırsatları, ihaleler", "notifPrefs"], ["gear", "Uygulama ayarları", "İlgi alanları ve konum", "goSettings"], ["help", "Yardım ve destek", "Sık sorulanlar, iletişim", "goHelp"], ["globe", "Dil · Language", window.NPLang && NPLang.get() === "en" ? "English" : "Türkçe", "lang"], ["info", "Hakkında", "Sürüm " + VERSION + ", gizlilik", "goAbout"]].map(([i, t, s, a]) => '<button class="row" data-act="' + a + '"><span class="ri">' + ic(i) + '</span><span class="rt"><b>' + t + '</b><small>' + s + '</small></span>' + ic("chev", "ic sm chev") + '</button>').join("") + '</div>' +
      '<button class="btn ' + (signed ? "danger" : "") + '" style="margin-top:20px" data-act="' + (signed ? "logout" : "goLogin") + '">' + ic(signed ? "logout" : "user", "ic sm") + (signed ? "Çıkış yap" : "Giriş yap") + '</button>' +
      (signed ? '<button class="btn ghost" style="margin-top:10px;color:var(--np-red-400)" data-act="deleteAccount">Hesabımı sil</button>' : '') + '</main>';
  };
  V.settings = () => nav("Uygulama Ayarları") + '<main class="wrap"><div class="h-sec" style="margin-top:4px"><h2 style="font-size:var(--fs-headline)">İlgi alanların</h2></div><p class="lead" style="margin:-6px 0 12px">Kapattığın sektörler akışta görünmez.</p><div class="rows">' +
    SEC_KEYS.map(k => '<label class="row"><span class="ri" style="background:color-mix(in srgb,' + SECTORS[k].c + ' 18%,transparent);color:' + SECTORS[k].c + '">' + ic(SECTORS[k].i) + '</span><span class="rt"><b>' + SECTORS[k].n + '</b><small>' + SECTORS[k].d + '</small></span><input type="checkbox" class="switch" data-hide="' + k + '"' + (S.hidden.includes(k) ? "" : " checked") + ' aria-label="' + SECTORS[k].n + '"></label>').join("") + '</div>' +
    '<div class="h-sec"><h2 style="font-size:var(--fs-headline)">Konum</h2></div>' + locBar() + '</main>';
  V.help = () => nav("Yardım ve Destek") + '<main class="wrap prose"><section class="qcard"><h3>Haberler nereden geliyor?</h3><p>COATNEWS, sektör yayınlarını ve kamu ihale duyurularını her gün tarar; boya ve kaplama ihtiyacı doğurabilecek projeleri satış potansiyeline göre önem sırasıyla listeler; zayıf fırsatlar gösterilmez.</p></section><section class="qcard"><h3>Konum filtresi nasıl çalışır?</h3><p>Haber metnindeki il, ilçe ve kurum adlarından konum bulunur (ör. Çorlu → Tekirdağ). Bölge ya da il seçerek akışı daraltabilirsin.</p></section><section class="qcard"><h3>Boya hesabı ne kadar kesin?</h3><p>Hesap; teknik föydeki hacimce katı madde ve film kalınlığıyla standart formülü kullanır. Ton başına yüzey değerleri tipiktir, kesin sonuç için proje metrajını kullan.</p></section><section class="qcard"><h3>Segmentler nasıl çalışır?</h3><p>Her haber Marine, Protective, Powder, Decorative veya Energy segmentlerinden birine atanır. Haberler sekmesinden segment seçerek o alandaki içerikleri görebilirsin.</p></section><section class="qcard"><h3>Dil nasıl değiştirilir?</h3><p>Ana sayfadaki TR/EN düğmesinden ya da Daha Fazla › Dil · Language satırından. Haber başlık ve özetleri kaynağın dilinde kalır.</p></section></main>';
  V.about = () => nav("Hakkında") + '<main class="wrap"><div class="phead">' + MARK() .replace('class="mark"', 'class="mark" style="width:80px;height:80px"') + '<b>COAT<span style="color:var(--np-blue-500)">NEWS</span></b><small>Sürüm ' + VERSION + ' · Global Coatings Media</small></div><p class="lead" style="text-align:center;margin:0 0 20px">COATNEWS; boya ve kaplama sektöründeki haberleri, yatırımları, teknolojileri ve pazar gelişmelerini bağımsız editoryal bir yaklaşımla bir araya getiren çok dilli medya platformudur.</p><div class="rows"><button class="row" data-go="legal"><span class="ri">' + ic("shield") + '</span><span class="rt"><b>Gizlilik politikası ve kullanım koşulları</b></span>' + ic("chev", "ic sm chev") + '</button><button class="row" data-go="credits"><span class="ri">' + ic("info") + '</span><span class="rt"><b>Fotoğraf kaynakları</b><small>Yazarlar ve lisanslar</small></span>' + ic("chev", "ic sm chev") + '</button></div><p class="foot">Veri: kamuya açık haber ve ihale kaynakları. Haber içerikleri ilgili yayıncılara aittir.<br>Son veri güncellemesi: ' + esc(UPD) + '</p></main>';
  V.credits = () => nav("Fotoğraf Kaynakları") + '<main class="wrap"><p class="lead" style="margin:6px 0 14px">Uygulamadaki fotoğraflar Wikimedia Commons\'tan alınmış, kırpılıp küçültülmüştür. Haber içerikleriyle ilgili değildir, konuyu temsil eder.</p><div class="list">' + PHOTO_CREDITS.map(([n, t, a, l, u, lu]) => '<div class="ccalc" style="align-items:flex-start"><span class="thumb" style="width:72px;height:56px">' + photoImg(n) + '</span><span style="flex:1;min-width:0"><b style="display:block;font-size:14px">' + esc(t) + '</b><small class="muted" style="display:block;font-size:12px;margin-top:2px">' + esc(a) + ' · ' + (lu ? '<a href="' + lu + '" target="_blank" rel="noopener" style="color:var(--np-blue-500)">' + esc(l) + '</a>' : esc(l)) + '</small><a href="' + u + '" target="_blank" rel="noopener" style="display:block;font-size:12px;color:var(--np-blue-500);margin-top:2px">Wikimedia Commons ↗</a></span></div>').join("") + '</div></main>';
  V.legal = () => nav("Gizlilik ve Koşullar") + '<main class="wrap prose"><section class="qcard"><h3>Gizlilik politikası</h3><p>COATNEWS reklam veya takip amaçlı veri toplamaz. Kayıtlı haberlerin, hesapların, konum ve ilgi alanı tercihlerin yalnızca cihazında saklanır. Hesap açarsan adın ve e-posta adresin, kimlik doğrulama için güvenli bir sunucuda (Supabase) tutulur ve üçüncü taraflarla paylaşılmaz. Hesabını istediğin an Profil › Hesabımı sil ile kalıcı olarak silebilirsin. Tam metin: <a href="https://kurnazrecep16-web.github.io/newspenguen/legal/privacy.html" target="_blank" rel="noopener">gizlilik politikası</a>.</p></section><section class="qcard"><h3>İçerik kaynakları</h3><p>Her haberin orijinal yayıncısı ve kaynak bağlantısı gösterilir. Özetler bilgilendirme amaçlıdır; asıl içerik ilgili yayıncıya aittir ve orijinal yayının yerine geçmez.</p></section><section class="qcard"><h3>Kullanım koşulları</h3><p>Boya hesapları tahmini değerlerdir; uygulama öncesi ürün teknik föyü ve proje spesifikasyonu esas alınmalıdır.</p></section></main>';

  /* ---------- Alt sayfa (sheet) ---------- */
  function sheet(html) {
    const el = $("sheet"); el.innerHTML = '<div class="bg" data-act="sheetClose"></div><div class="pn" role="dialog" aria-modal="true"><div class="grab"></div>' + html + '</div>'; el.hidden = false;
    requestAnimationFrame(() => el.classList.add("show")); document.body.style.overflow = "hidden";
  }
  function closeSheet() { const el = $("sheet"); el.classList.remove("show"); document.body.style.overflow = ""; setTimeout(() => { el.hidden = true; el.innerHTML = ""; }, 240); }

  /* ---------- Kimlik doğrulama (Supabase Auth, REST) ---------- */
  async function auth(path, body) {
    const r = await fetch(SUPA_URL + "/auth/v1/" + path, { method: "POST", headers: { apikey: SUPA_KEY, "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.msg || j.error_description || j.message || "İşlem tamamlanamadı");
    return j;
  }
  const AUTH_ERR = m => /invalid login|invalid_credentials/i.test(m) ? "E-posta ya da şifre hatalı." : /already registered|already exists/i.test(m) ? "Bu e-posta ile zaten bir hesap var." : /password/i.test(m) ? "Şifre en az 8 karakter olmalı." : /network|fetch/i.test(m) ? "Bağlantı kurulamadı. İnternetini kontrol et." : m;
  // Hesap silme: Supabase'deki delete_my_account() yalnızca oturumdaki kullanıcının kendi hesabını siler.
  async function deleteAccount() {
    const call = tok => fetch(SUPA_URL + "/rest/v1/rpc/delete_my_account", { method: "POST", headers: { apikey: SUPA_KEY, Authorization: "Bearer " + tok, "Content-Type": "application/json" }, body: "{}" });
    let tok = S.session && S.session.access_token;
    if (!tok) throw new Error("oturum yok");
    let r = await call(tok);
    if (r.status === 401 && S.session.refresh_token) {
      const j = await auth("token?grant_type=refresh_token", { refresh_token: S.session.refresh_token }).catch(() => null);
      if (!j || !j.access_token) throw new Error("oturum sona erdi");
      S.session = { access_token: j.access_token, refresh_token: j.refresh_token }; store.set("session", S.session);
      r = await call(j.access_token);
    }
    if (r.status === 401) throw new Error("oturum sona erdi");
    if (!r.ok) throw new Error("silinemedi " + r.status);
  }
  function setUser(u, session) { S.user = u; S.session = session || null; store.set("user", u); store.set("session", S.session); }

  /* =========================================================
     ÇİZİM
     ========================================================= */
  function render(dir) {
    const c = cur(), name = c.name;
    if (name !== "home") S.segOpen = false;
    const el = $("screen");
    el.className = "screen " + (dir === "back" ? "enter-back" : dir === "fwd" ? "enter" : "") + (NO_TAB.includes(name) ? " notab" : "");
    el.innerHTML = (V[name] || V.home)(c.p);
    const tb = $("tabbar");
    if (NO_TAB.includes(name)) tb.hidden = true;
    else {
      tb.hidden = false; const t = TAB_OF[name] || "home";
      tb.innerHTML = '<button class="sbrand" data-act="goHome" aria-label="Ana Sayfa">' + MARK() + '<span><b>COAT<span style="color:var(--np-blue-500)">NEWS</span></b><small>Global Coatings Media</small></span></button><div class="in">' + [["home", "Ana Sayfa", "home"], ["sectors", "Haberler", "news"], ["risk", "Risk", "shieldchk"], ["calc", "Hesapla", "calc"], ["more", "Daha Fazla", "more"]].map(([k, l, i]) => '<button class="tab" data-tab="' + k + '"' + (t === k ? ' aria-current="page"' : '') + '>' + ic(i) + l + '</button>').join("") + '</div>';
    }
    if (name === "search") { doSearch(); const q = $("q"); if (q && !q.value) setTimeout(() => q.focus(), 50); }
    if (name === "home") heroDots();
    if (window.NPNative && NPNative.setBar) NPNative.setBar(["risk", "sectors", "home", "location", "calc"].includes(name));
  }
  function heroDots() {
    const tr = $("herotrack"); if (!tr) return;
    /* Masaüstünde fareyle gezinme: noktalar ve ok tuşları kaydırır */
    document.querySelectorAll(".hero .dots i").forEach((d, j) => { d.setAttribute("role", "button"); d.tabIndex = 0; d.setAttribute("aria-label", (j + 1) + ". habere git"); d.onclick = () => tr.scrollTo({ left: j * tr.clientWidth, behavior: "smooth" }); d.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); d.onclick(); } }; });
    const hero = tr.closest(".hero"); if (hero && !hero.querySelector(".harrow")) {
      const mk = (dir, lbl) => { const b = document.createElement("button"); b.className = "harrow " + dir; b.setAttribute("aria-label", lbl); b.innerHTML = ic(dir === "prev" ? "left" : "chev", "ic sm"); b.onclick = e => { e.stopPropagation(); tr.scrollBy({ left: (dir === "prev" ? -1 : 1) * tr.clientWidth, behavior: "smooth" }); }; hero.appendChild(b); };
      mk("prev", "Önceki haber"); mk("next", "Sonraki haber");
    }
    tr.addEventListener("scroll", () => { const k = Math.round(tr.scrollLeft / tr.clientWidth); document.querySelectorAll(".hero .dots i").forEach((d, j) => d.classList.toggle("on", j === k)); }, { passive: true });
  }
  function refreshCalc() {
    const a = $("carea"); if (a) a.textContent = f(areaOf(), 0) + " m²";
  }

  /* =========================================================
     OLAYLAR
     ========================================================= */
  /* Onboarding: parmakla sağa/sola kaydırma (sürükleme takip edilir, 50 px üstü sayfa değişir) */
  (() => {
    let x0 = null, y0 = 0, dx = 0, lock = null;
    const el = () => document.querySelector(".onb");
    const start = (x, y) => { if (cur().name !== "onboarding" || !el()) return; x0 = x; y0 = y; dx = 0; lock = null; };
    const move = (x, y, ev) => {
      if (x0 === null) return;
      dx = x - x0; const dy = y - y0;
      if (lock === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) lock = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (lock !== "x") return;
      if (ev && ev.cancelable) ev.preventDefault();
      const k = cur().p.k || 0, edge = (dx > 0 && k === 0) ? 0.25 : 1;
      const o = el(); if (o) { o.style.transition = "none"; o.style.transform = "translateX(" + (dx * edge) + "px)"; o.style.opacity = String(1 - Math.min(Math.abs(dx) / 900, .25)); }
    };
    const end = () => {
      if (x0 === null) return;
      const k = cur().p.k || 0, o = el(), d = dx; x0 = null;
      if (lock === "x" && d < -50) { if (k < ONB.length - 1) { cur().p.k = k + 1; return render("fwd"); } S.onboarded = true; store.set("onboarded", true); return go(S.user ? "home" : "login", {}, { root: true }); }
      if (lock === "x" && d > 50 && k > 0) { cur().p.k = k - 1; return render("back"); }
      if (o) { o.style.transition = "transform .2s ease, opacity .2s ease"; o.style.transform = ""; o.style.opacity = ""; }
    };
    document.addEventListener("touchstart", e => start(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    document.addEventListener("touchmove", e => move(e.touches[0].clientX, e.touches[0].clientY, e), { passive: false });
    document.addEventListener("touchend", end); document.addEventListener("touchcancel", end);
    let md = false;
    document.addEventListener("mousedown", e => { md = true; start(e.clientX, e.clientY); });
    document.addEventListener("mousemove", e => { if (md) move(e.clientX, e.clientY); });
    document.addEventListener("mouseup", () => { if (md) { md = false; if (lock === "x" && Math.abs(dx) > 8) suppressClick = true; end(); } });
  })();
  let suppressClick = false;
  document.addEventListener("click", async e => {
    if (suppressClick) { suppressClick = false; e.preventDefault(); return; }
    if (S.segOpen && !e.target.closest(".segdd")) { S.segOpen = false; render(); if (!e.target.closest("[data-tab],[data-go],[data-open],[data-act],[data-save]")) return; }
    const t = e.target.closest("[data-tab],[data-go],[data-back],[data-open],[data-save],[data-share],[data-seg],[data-kind],[data-proj],[data-sector],[data-ptab],[data-stab],[data-act],[data-locc],[data-locr],[data-loco],[data-cmode],[data-m2t],[data-loss],[data-cdel],[data-step],[data-iseg],[data-tl],[data-ccur]");
    if (!t) return;
    const d = t.dataset;
    if (t.tagName === "A") return;
    if (d.save) { e.preventDefault(); e.stopPropagation(); toggleSave(d.save); document.querySelectorAll('[data-save="' + CSS.escape(d.save) + '"]').forEach(b => b.setAttribute("aria-pressed", String(isSaved(d.save)))); if (cur().name === "saved") render(); return; }
    if (d.tl) { const r = t.closest("[data-tlroot]"), i = r && get(r.dataset.tlroot); if (i) tlApply(i, d.tl, true); return; }
    cur().y = window.scrollY;
    if (d.tab) return tab(d.tab);
    if (d.back) return back();
    if (d.go) {
      if (d.go === "calcResult" || d.go === "calcSystem") {
        saveC();
        const from = cur().name === "calcSurface" ? 0 : cur().name === "calcSystem" ? 1 : -1;
        if (from >= 0) { const e = calcErrs(from); cur().p.errs = e; if (Object.keys(e).length) { render(); const x = document.querySelector('[aria-invalid="true"],.err'); if (x) x.scrollIntoView({ block: "center", behavior: "smooth" }); toast("Eksik veya hatalı alanları düzelt"); return; } }
      }
      return go(d.go);
    }
    if (d.ccur) { C.cur = d.ccur; saveC(); return render(); }
    if (d.open) { const i = get(d.open); return go(i && i._isProject ? "project" : "news", { id: d.open }); }
    if (d.share) { const i = get(d.share); return share(i.company || i.title, i.url); }
    if (d.seg) { S.seg = d.seg; S.segOpen = false; return render(); }
    if (d.kind) { S.kind = d.kind; return render(); }
    if (d.proj) { S.proj = d.proj; return render(); }
    if (d.sector) { S.kind = "all"; return go("opps", { sector: d.sector }); }
    if (d.ptab) { cur().p.t = d.ptab; return render(); }
    if (d.stab) { S.savedTab = d.stab; return render(); }
    if (d.iseg) { S.iseg = d.iseg; return render(); }
    if (d.step) { saveC(); const order = ["calcSurface", "calcSystem", "calcResult"]; const from = order.indexOf(cur().name), to = order.indexOf(d.step); if (to === from) return;
      if (to > from) { const e = {}; for (let st = from; st < to && st < 2; st++) Object.assign(e, calcErrs(st)); if (Object.keys(e).length) { cur().p.errs = e; render(); toast("Önce eksik veya hatalı alanları düzelt"); return; } } S.stack.pop(); S.stack.push({ name: d.step, p: {} }); return render(to < from ? "back" : "fwd"); }
    if (d.cmode) { if (d.cmode === "area" && C.mode === "ton" && areaOf() > 0) C.area = Math.round(areaOf()); C.mode = d.cmode; saveC(); return render(); }
    if (d.m2t) { C.m2t = num(d.m2t); saveC(); return render(); }
    if (d.loss) { C.loss = num(d.loss); saveC(); return render(); }
    if (d.cdel) { if (C.layers.length > 1) { C.layers.splice(+d.cdel, 1); saveC(); render(); } else toast("En az bir kat olmalı"); return; }
    const dr = cur().p.draft;
    if (d.locc) { dr.sel.has(d.locc) ? dr.sel.delete(d.locc) : dr.sel.add(d.locc); return render(); }
    if (d.locr) { const cs = REGIONS.find(([r]) => r === d.locr)[1], all = cs.every(c => dr.sel.has(c)); cs.forEach(c => all ? dr.sel.delete(c) : dr.sel.add(c)); return render(); }
    if (d.loco) { dr.open = dr.open === d.loco ? null : d.loco; return render(); }
    const a = d.act;
    if (a === "locAll" || a === "locNone") { dr.sel.clear(); return render(); }
    if (a === "locMine") { const on = MINE.every(c => dr.sel.has(c)); MINE.forEach(c => on ? dr.sel.delete(c) : dr.sel.add(c)); return render(); }
    if (a === "locApply") { S.loc = new Set(dr.sel); store.set("loc", [...S.loc]); S.seg = "all"; toast(S.loc.size ? "Konum filtresi uygulandı" : "Tüm konumlar gösteriliyor"); return back(); }
    if (a === "onbGo") { const j = +t.dataset.k, k0 = cur().p.k || 0; if (j === k0) return; cur().p.k = j; return render(j > k0 ? "fwd" : "back"); }
    if (a === "onbNext") { cur().p.k = (cur().p.k || 0) + 1; return render("fwd"); }
    if (a === "onbDone") { S.onboarded = true; store.set("onboarded", true); return go(S.user ? "home" : "login", {}, { root: true }); }
    if (a === "pwToggle") { const inp = t.parentElement.querySelector("input"); inp.type = inp.type === "password" ? "text" : "password"; t.innerHTML = ic(inp.type === "password" ? "eye" : "eyeoff", "ic sm"); return; }
    if (a === "guest") { return go("home", {}, { root: true }); }
    if (a === "forgot") { const em = document.querySelector('[name="email"]').value.trim(); if (!/\S+@\S+\.\S+/.test(em)) { $("ferr").textContent = "Şifre sıfırlama için önce e-postanı yaz."; return; } try { await auth("recover", { email: em }); toast("Sıfırlama bağlantısı e-postana gönderildi"); } catch (er) { $("ferr").textContent = AUTH_ERR(er.message); } return; }
    if (a === "lang") { const cl = window.NPLang ? NPLang.get() : "tr"; return sheet('<h2>Dil · Language</h2><div class="rows" style="margin-top:12px">' + [["tr", "Türkçe"], ["en", "English"]].map(([k, l]) => '<button class="row" data-act="setLang" data-l="' + k + '"><span class="rt"><b>' + l + '</b></span><span class="cbox' + (cl === k ? " on" : "") + '"></span></button>').join("") + '</div><p class="hint" style="margin-top:10px">Kayıtlı çevirisi olan haberler seçilen dilde, diğerleri kaynağın dilinde gösterilir. · Stories with a stored translation appear in the selected language; others in the source language.</p>'); }
    if (a === "setLang") { closeSheet(); if (window.NPLang) NPLang.set(d.l); return; }
    if (a === "segDD") { S.segOpen = !S.segOpen; return render(); }
    if (a === "goHome") { if (cur().name === "home") { window.scrollTo({ top: 0, behavior: "smooth" }); return; } return tab("home"); }
    if (a === "goSaved") return go("saved");
    if (a === "goLogin") return go("login");
    if (a === "goSettings") return go("settings");
    if (a === "goHelp") return go("help");
    if (a === "goAbout") return go("about");
    if (a === "logout") { setUser(null, null); toast("Çıkış yapıldı"); return render(); }
    if (a === "deleteAccount") return sheet('<h2>Hesabını sil</h2><p class="lead" style="margin:8px 0 16px">Hesabın, adın ve e-posta adresin sunucudan kalıcı olarak silinir. Bu işlem geri alınamaz. Cihazındaki kayıtlı haberler ve hesaplar bu cihazda kalır.</p><div class="stack"><button class="btn danger" data-act="deleteAccountGo">Hesabımı kalıcı olarak sil</button><button class="btn secondary" data-act="sheetClose">Vazgeç</button></div>');
    if (a === "deleteAccountGo") {
      try { await deleteAccount(); closeSheet(); setUser(null, null); toast("Hesabın silindi"); return go("home", {}, { root: true }); }
      catch (e) { closeSheet(); return toast(/oturum|session/i.test(e.message) ? "Oturumun sona ermiş. Tekrar giriş yapıp yeniden dene." : "Hesap silinemedi. İnternetini kontrol edip tekrar dene."); }
    }
    if (a === "editProfile") return sheet('<h2>Profil bilgileri</h2><form class="stack" data-form="profile" style="margin-top:12px"><label class="field"><span class="lbl">Ad soyad</span><span class="input"><input name="name" value="' + esc(S.user.name || "") + '" autocomplete="name"></span></label><label class="field"><span class="lbl">E-posta</span><span class="input"><input value="' + esc(S.user.email || "") + '" disabled></span></label><button class="btn" type="submit">Kaydet</button></form>');
    if (a === "notifPrefs") return sheet('<h2>Bildirim tercihleri</h2><p class="lead" style="margin-bottom:12px">Hangi bildirimleri almak istediğini seç.' + (window.NPNative ? '' : ' Bildirimler iPhone ve Android uygulamasında çalışır.') + '</p><div class="rows">' + [["daily", "Günlük bülten", "Her sabah 09:00\'da yeni fırsatlar ve haberler"], ["tender", "Kayıtlı ihale hatırlatması", "Kaydettiğin ihalenin son teklifinden 2 gün önce"], ["weekly", "Haftalık özet", "Pazartesi sabahı"]].map(([k, t, s]) => '<label class="row"><span class="rt"><b>' + t + '</b><small>' + s + '</small></span><input type="checkbox" class="switch" data-notif="' + k + '"' + (S.notif[k] ? " checked" : "") + '></label>').join("") + '</div>');
    if (a === "sheetClose") return closeSheet();
    if (a === "addLayer") { C.layers.push(L3("Kat " + (C.layers.length + 1), "", "")); saveC(); render(); setTimeout(() => { const ls = document.querySelectorAll(".layer"); ls[ls.length - 1].scrollIntoView({ behavior: "smooth", block: "center" }); }, 50); return; }
    if (a === "shareCalc") return share("Boya hesabı", null, calcText(cur().p.calc || C));
    if (a === "saveCalc") return sheet('<h2>Hesabı kaydet</h2><form class="stack" data-form="saveCalc" style="margin-top:12px"><label class="field"><span class="lbl">Hesap adı</span><span class="input"><input name="name" value="' + esc("Hesap · " + f(areaOf(), 0) + " m²") + '"></span></label><button class="btn" type="submit">Kaydet</button></form>');
    if (a === "openCalc") return go("calcResult", { calc: S.calcs[+d.k].c });
    if (a === "loadCalc") { C = JSON.parse(JSON.stringify(cur().p.calc)); saveC(); return go("calcSurface", {}, { replace: true }); }
    if (a === "delCalc") { S.calcs.splice(+d.k, 1); store.set("calcs", S.calcs); toast("Hesap silindi"); return render(); }
    if (a === "calcHelp") return sheet('<h2>Boya hesabı nasıl çalışır?</h2><div class="prose" style="margin-top:10px"><p><b>Çelik tonajı:</b> Sadece tonaj biliniyorsa kullan. Alan, profil tipine göre ortalama m²/ton katsayısıyla tahmin edilir (ağır profil 12, orta 20, hafif 35, ince sac 50 m²/ton). Kesin alan için proje metrajını esas al.</p><p><b>Yüzey alanı:</b> Metrajdan boyanacak alan biliniyorsa kullan.</p><p><b>Fire (uygulama kaybı):</b> Püskürtme kaybı, pürüzlülük ve profil şekli kaynaklı kayıp. Pratik yayılmaya bir kez uygulanır.</p><p><b>Hacimce katı madde:</b> Teknik föydeki “Volume solids”.</p><p><b>DFT / WFT:</b> Kuru ve yaş film kalınlığı. WFT = DFT × 100 ÷ katı madde.</p><p><b>Formüller:</b> Teorik yayılma = katı madde × 10 ÷ DFT · Pratik yayılma = teorik × (1 − fire) · Litre = alan × kat sayısı ÷ pratik yayılma.</p></div>');
    if (a === "goProjects") return go("projects");
    if (a === "konkPdf") return konkPdf();
    if (a === "kSearchAll") { S.kq = S.q; S.kst = "all"; S.ksec = "all"; S.kil = "all"; S.klim = 40; return tab("risk"); }
    if (a === "kst") { S.kst = d.v; S.klim = 40; return render(); }
    if (a === "kper") { S.kper = d.v; S.klim = 40; return render(); }
    if (a === "ksec") { S.ksec = d.v; S.klim = 40; closeSheet(); return render(); }
    if (a === "kil") { S.kil = d.v; S.klim = 40; closeSheet(); return render(); }
    if (a === "kClear") { S.kst = "all"; S.ksec = "all"; S.kil = "all"; S.kq = ""; S.ksort = "new"; S.ksOpen = false; S.klim = 40; return render(); }
    if (a === "kMore") { const y = window.scrollY; S.klim += 60; render(); window.scrollTo(0, y); return; }
    if (a === "kOpen") { const g = KLAST[+d.k]; if (g) { S.kcur = g; sheet(kDetail(g)); } return; }
    if (a === "kShare") { const g = S.kcur; if (g) share(g.name + " · " + g.st[0], g.last.url, g.name + " – " + g.st[0] + " (" + kDate(g.last.date) + ")"); return; }
    if (a === "ntab") { S.ntab = d.v; window.scrollTo(0, 0); return render(); }
    if (a === "kSearchToggle") { S.ksOpen = !(S.ksOpen || S.kq); if (!S.ksOpen) S.kq = ""; render(); const q = document.querySelector("[data-kq]"); if (q) q.focus(); return; }
    if (a === "kSort") { S.ksort = d.v; S.klim = 40; closeSheet(); return render(); }
    if (a === "kStSheet") { S.kst = d.v; S.klim = 40; closeSheet(); return render(); }
    if (a === "kFilterSheet") { const base = kPool(S.kq ? "365" : S.kper, true), cnt = k => k === "all" ? base.length : base.filter(g => g.st[2] === k).length;
      const row = (a2, k, l, n2, on) => '<button class="row" data-act="' + a2 + '" data-v="' + k + '"><span class="rt"><b>' + l + '</b></span>' + (n2 != null ? '<span class="cnt">' + n2 + '</span>' : '') + '<span class="cbox' + (on ? " on" : "") + '"></span></button>';
      return sheet('<h2>Aşama ve sıralama</h2><h3 class="kday">Aşama</h3><div class="rows">' + [["all", "Tümü"], ["yeni", "Geçici mühlet"], ["kesin", "Kesin mühlet / uzatma"], ["tasdik", "Tasdik"], ["ret", "Ret / iflas"], ["diger", "Diğer ilanlar (duruşma, davet…)"]].map(([k, l]) => row("kStSheet", k, l, cnt(k), S.kst === k)).join("") + '</div><h3 class="kday">Sıralama</h3><div class="rows">' + [["new", "En yeni ilan"], ["az", "Firma adı (A–Z)"], ["cnt", "En çok ilan"]].map(([k, l]) => row("kSort", k, l, null, S.ksort === k)).join("") + '</div><button class="btn ghost" style="margin-top:10px" data-act="kHelp">Aşamalar ne anlama geliyor?</button>'); }
    if (a === "kBell") { const all = kNew(), nw = all.slice(0, 12); store.set("konk_seen", (KONK[0] || {}).date || ""); render();
      return sheet('<h2>Yeni konkordato ilanları</h2>' + (nw.length ? '<p class="hint" style="margin:4px 0 10px">Son ziyaretinden bu yana ' + all.length + ' yeni ilan eklendi.</p><div class="ktls">' + nw.map(r => { const s2 = kStage(r.kind); return '<a class="ktl" href="' + esc(r.url) + '" target="_blank" rel="noopener"><i style="background:' + s2[1] + '"></i><span><b>' + esc(r.company) + '</b><small>' + esc(s2[0]) + ' · ' + kDate(r.date) + (r.il ? ' · ' + esc(r.il) : '') + '</small></span>' + ic("chev", "ic sm") + '</a>'; }).join("") + '</div>' : '<p class="hint" style="margin:6px 0 4px">Son ziyaretinden bu yana yeni ilan eklenmedi. Liste her sabah güncellenir.</p>')); }
    if (a === "kHelp") return sheet('<h2>Aşamalar ne anlama geliyor?</h2><div class="khelp">' + [["yeni", "Geçici mühlet"], ["kesin", "Kesin mühlet / uzatma"], ["tasdik", "Tasdik"], ["ret", "Ret / iflas"], ["diger", "Diğer ilanlar"]].map(([k, l]) => '<div style="--kc:' + kStage({ yeni: "Geçici Mühlet", kesin: "Kesin Mühlet", tasdik: "Tasdik", ret: "Reddi", diger: "" }[k])[1] + '"><b>' + l + '</b><p>' + esc(K_MEAN[k]) + '</p></div>').join("") + '</div><p class="hint" style="margin-top:12px">Ekranda son 30 gün veya son 12 ay seçilebilir. PDF her zaman son 12 ayı, seçtiğin filtrelerle indirir.</p>');
    if (a === "kIlSheet") { const m = new Map(); for (const g of kGroups(KONK)) { const k = g.il || "Belirtilmemiş"; m.set(k, (m.get(k) || 0) + 1); } const ils = [...m].sort((x, y) => y[1] - x[1]); return sheet('<h2>İle göre filtrele</h2><p class="hint" style="margin:4px 0 10px">Son 12 ayda ilanı olan şirket sayıları</p><div class="rows ksecrows">' + [["all", "Tüm Türkiye", kGroups(KONK).length]].concat(ils.map(([k, n]) => [k, k, n])).map(([k, l, n]) => '<button class="row" data-act="kil" data-v="' + esc(k) + '"><span class="rt"><b>' + esc(l) + '</b></span><span class="cnt">' + n + '</span><span class="cbox' + (S.kil === k ? " on" : "") + '"></span></button>').join("") + '</div>'); }
    if (a === "oSegSheet") { const base = visible(); return sheet('<h2>Segmente göre filtrele</h2><div class="rows ksecrows" style="margin-top:10px">' + [["all", "Tüm segmentler", base.length]].concat(SEC_KEYS.map(k => [k, SECTORS[k].n, base.filter(i => i._s === k).length])).map(([k, l, n]) => '<button class="row" data-act="oSeg" data-v="' + k + '"><span class="rt"><b>' + esc(l) + '</b></span><span class="cnt">' + n + '</span><span class="cbox' + (S.oseg === k ? " on" : "") + '"></span></button>').join("") + '</div>'); }
    if (a === "oSeg") { S.oseg = d.v; S.kind = "all"; closeSheet(); return render(); }
    if (a === "oSegClr") { e.stopPropagation(); S.oseg = "all"; S.kind = "all"; return render(); }
    if (a === "oSortSheet") return sheet('<h2>Sıralama</h2><div class="rows ksecrows" style="margin-top:10px">' + Object.entries(O_SORT).map(([k, l]) => '<button class="row" data-act="oSort" data-v="' + k + '"><span class="rt"><b>' + l + '</b>' + (k === "dl" ? '<small>Teklif tarihi geçmemiş ihaleler önce</small>' : '') + '</span><span class="cbox' + (S.osort === k ? " on" : "") + '"></span></button>').join("") + '</div>');
    if (a === "oSort") { S.osort = d.v; closeSheet(); return render(); }
    if (a === "oSortClr") { e.stopPropagation(); S.osort = "new"; return render(); }
    if (a === "oLoc") return go("location");
    if (a === "locNoneO") { e.stopPropagation(); S.loc = new Set(); store.set("loc", []); return render(); }
    if (a === "oClear") { S.oseg = "all"; S.kind = "all"; S.osort = "new"; S.loc = new Set(); store.set("loc", []); return render(); }
    if (a === "kSecSheet") { const all = kGroups(KONK).length; return sheet('<h2>Sektöre göre filtrele</h2><p class="hint" style="margin:4px 0 10px">Son 12 ayda konkordato veya iflas ilanı olan şirket sayıları</p><div class="rows ksecrows">' + [["all", "Tüm sektörler", all]].concat(kSectors().map(([k, n]) => [k, k, n])).map(([k, l, n]) => '<button class="row" data-act="ksec" data-v="' + esc(k) + '"><span class="rt"><b>' + esc(l) + '</b></span><span class="cnt">' + n + '</span><span class="cbox' + (S.ksec === k ? " on" : "") + '"></span></button>').join("") + '</div>'); }
    if (a === "savedCalcs") { S.savedTab = "calcs"; return tab("saved"); }
  });

  let kqT = 0;
  document.addEventListener("input", e => {
    const t = e.target, d = t.dataset || {};
    if (d.q) { S.q = t.value; return doSearch(); }
    if (d.kq != null) { S.kq = t.value; S.klim = 40; clearTimeout(kqT); kqT = setTimeout(() => { const pos = t.selectionStart; render(); const q = document.querySelector("[data-kq]"); if (q) { q.focus(); try { q.setSelectionRange(pos, pos); } catch (_) { } } }, 180); return; }
    if (d.locq) { cur().p.draft.q = t.value; const pos = t.selectionStart; render(); const q = document.querySelector("[data-locq]"); q.focus(); q.setSelectionRange(pos, pos); return; }
    if ((d.cf || d.cl) && t.closest(".input.bad")) { const w = t.closest(".input"); w.classList.remove("bad"); t.removeAttribute("aria-invalid"); const er = w.parentElement.querySelector(".err"); if (er) er.remove(); const pe = cur().p.errs; if (pe) delete pe[d.cf || d.cl]; }
    if (d.cf) {
      C[d.cf] = t.value; saveC(); refreshCalc();
      if (d.cf === "m2t") document.querySelectorAll("[data-m2t]").forEach(b => b.setAttribute("aria-pressed", String(num(b.dataset.m2t) === num(t.value))));
      if (d.cf === "loss") document.querySelectorAll("[data-loss]").forEach(b => b.setAttribute("aria-pressed", String(num(b.dataset.loss) === num(t.value))));
      return;
    }
    if (d.cl) {
      const [i, k] = d.cl.split("."), l = C.layers[+i];
      const setF = (sel, v) => { const x = document.querySelector(sel); if (x && x !== document.activeElement) x.value = v; };
      if (k === "wft") { const w = num(t.value), v = num(l.vs); l.dft = w > 0 && v > 0 ? Math.round(w * v / 100) : ""; setF('[data-cl="' + i + '.dft"]', l.dft); }
      else { l[k] = t.value; if (k === "dft" || k === "vs") setF('[data-cl="' + i + '.wft"]', wftOf(l)); }
      saveC(); return;
    }
  });
  document.addEventListener("change", e => {
    const t = e.target, d = t.dataset || {};
    if (d.hide) { S.hidden = t.checked ? S.hidden.filter(x => x !== d.hide) : [...S.hidden, d.hide]; store.set("hidden", S.hidden); S.seg = "all"; return; }
    if (d.notif) { S.notif[d.notif] = t.checked; store.set("notif", S.notif); syncNotifs(); return; }
  });
  document.addEventListener("submit", async e => {
    const fm = e.target, kind = fm.dataset.form; if (!kind) return;
    e.preventDefault();
    const v = Object.fromEntries(new FormData(fm)), err = $("ferr"), btn = fm.querySelector('[type="submit"]');
    const fail = m => { if (err) err.textContent = m; };
    if (kind === "login" || kind === "signup") {
      if (!/\S+@\S+\.\S+/.test(v.email || "")) return fail("Geçerli bir e-posta yaz.");
      if ((v.password || "").length < (kind === "signup" ? 8 : 1)) return fail(kind === "signup" ? "Şifre en az 8 karakter olmalı." : "Şifreni yaz.");
      if (kind === "signup" && !(v.name || "").trim()) return fail("Adını yaz.");
      if (kind === "signup" && !fm.querySelector('[name="terms"]').checked) return fail("Devam etmek için koşulları kabul et.");
      btn.disabled = true; fail("");
      try {
        if (kind === "login") {
          const j = await auth("token?grant_type=password", { email: v.email, password: v.password });
          setUser({ name: (j.user && j.user.user_metadata && j.user.user_metadata.name) || v.email.split("@")[0], email: v.email }, { access_token: j.access_token, refresh_token: j.refresh_token });
          toast("Hoş geldin, " + displayName()); go("home", {}, { root: true });
        } else {
          const j = await auth("signup", { email: v.email, password: v.password, data: { name: v.name.trim() } });
          if (j.access_token) { setUser({ name: v.name.trim(), email: v.email }, { access_token: j.access_token, refresh_token: j.refresh_token }); toast("Hesabın oluşturuldu"); go("home", {}, { root: true }); }
          else { toast("Onay bağlantısı e-postana gönderildi"); setUser({ name: v.name.trim(), email: v.email, pending: true }, null); go("home", {}, { root: true }); }
        }
      } catch (er) { fail(AUTH_ERR(er.message)); } finally { btn.disabled = false; }
      return;
    }
    if (kind === "profile") { S.user.name = (v.name || "").trim() || S.user.name; store.set("user", S.user); closeSheet(); toast("Profil güncellendi"); return render(); }
    if (kind === "saveCalc") { S.calcs.unshift({ name: (v.name || "Hesap").trim(), d: fdate(new Date().toISOString().slice(0, 10)), c: JSON.parse(JSON.stringify(C)) }); store.set("calcs", S.calcs); closeSheet(); toast("Hesap Kayıtlılar'a eklendi"); return; }
  });

  function share(title, url, text) {
    const Pl = window.Capacitor && window.Capacitor.Plugins, native = window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
    const payload = { title, text: text || title, url: url || undefined };
    if (native && Pl && Pl.Share) return Pl.Share.share(payload).catch(() => { });
    if (navigator.share) return navigator.share(payload).catch(() => { });
    try { navigator.clipboard.writeText(text || url || title); toast("Panoya kopyalandı"); } catch (_) { toast("Paylaşım bu cihazda desteklenmiyor"); }
  }

  /* ---------- Başlangıç ---------- */
  window.NPApp = { go, tab, back, state: S, rerender: () => render(), cur,
    /* Eklenti modülleri (app/gbi.js) için: ekran kaydı ve ortak bileşenler */
    views: V, tabOf: TAB_OF, noTab: NO_TAB, ui: { nav, tabNav, ic, esc, toast, sheet, closeSheet, MARK }, supa: { url: SUPA_URL, key: SUPA_KEY } };
  S.stack = [{ name: "splash", p: {} }];
  render();
  setTimeout(() => { if (cur().name === "splash") go(S.onboarded ? "home" : "onboarding", { k: 0 }, { root: true }); }, 1400);
})();
