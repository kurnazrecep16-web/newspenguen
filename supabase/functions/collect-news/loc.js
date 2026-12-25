/* COATNEWS · konum çözücü (uygulama ve toplayıcı aynı dosyayı kullanır)
   Bu dosyanın bir kopyası supabase/functions/collect-news/loc.js'tedir; tests/loc.test.mjs ikisinin aynı olduğunu denetler.
   Haberin proje sahasını bulur: kapsam (site · national · abroad), il(ler), ilçe, ülke.
   Öncelik: toplayıcının yapılandırılmış alanı (TED ülkesi, ilan.gov.tr ili) > şirket/proje satırı > başlık + özet.
   Şirket merkezi ("Kocaeli'de bulunan", "Isparta merkezli", "… yapan şirket") proje sahası sayılmaz. */
(function (g) {
  const REGIONS = [
    ["Marmara", ["İstanbul", "Edirne", "Kırklareli", "Tekirdağ", "Çanakkale", "Kocaeli", "Yalova", "Sakarya", "Bilecik", "Bursa", "Balıkesir"]],
    ["Ege", ["İzmir", "Manisa", "Aydın", "Denizli", "Muğla", "Afyonkarahisar", "Kütahya", "Uşak"]],
    ["Akdeniz", ["Antalya", "Isparta", "Burdur", "Mersin", "Adana", "Hatay", "Osmaniye", "Kahramanmaraş"]],
    ["İç Anadolu", ["Ankara", "Konya", "Karaman", "Aksaray", "Niğde", "Nevşehir", "Kırşehir", "Kırıkkale", "Kayseri", "Sivas", "Yozgat", "Çankırı", "Eskişehir"]],
    ["Karadeniz", ["Zonguldak", "Karabük", "Bartın", "Kastamonu", "Sinop", "Samsun", "Ordu", "Giresun", "Trabzon", "Rize", "Artvin", "Gümüşhane", "Bayburt", "Tokat", "Amasya", "Çorum", "Bolu", "Düzce"]],
    ["Doğu Anadolu", ["Erzurum", "Erzincan", "Kars", "Ardahan", "Iğdır", "Ağrı", "Van", "Muş", "Bitlis", "Bingöl", "Elazığ", "Malatya", "Tunceli", "Hakkari"]],
    ["Güneydoğu Anadolu", ["Gaziantep", "Kilis", "Adıyaman", "Şanlıurfa", "Diyarbakır", "Mardin", "Batman", "Siirt", "Şırnak"]]
  ];
  // İlçe, semt, kurum ve tesis adları. Görünen ad (büyük harfli) kartta ilçe olarak yazılır.
  const ALIAS = {
    "İstanbul": ["İBB", "İSKİ", "Çatalca", "Silivri", "Arnavutköy", "Hadımköy", "Beyoğlu", "Başakşehir", "Bayrampaşa", "Esenyurt", "Büyükçekmece", "Küçükçekmece", "Avcılar", "Beylikdüzü", "Eyüpsultan", "Sarıyer", "Kağıthane", "Şişli", "Mecidiyeköy", "Fatih", "Zeytinburnu", "Bakırköy", "Bağcılar", "Güngören", "Esenler", "Sultangazi", "Gaziosmanpaşa", "Kadıköy", "Üsküdar", "Ataşehir", "Ümraniye", "Maltepe", "Kartal", "Pendik", "Tuzla", "Beykoz", "Çekmeköy", "Sancaktepe", "Sultanbeyli", "Şile", "Halkalı", "Ispartakule", "Avrupa Yakası", "Anadolu Yakası", "Asya Yakası"],
    "Tekirdağ": ["Çorlu", "Çerkezköy", "Kapaklı", "Ergene", "Velimeşe", "Hayrabolu", "Malkara", "Süleymanpaşa", "Marmaraereğlisi", "Şarköy", "Muratlı", "Saray"],
    "Edirne": ["Keşan", "Uzunköprü", "İpsala", "Enez", "Havsa", "Kapıkule"],
    "Kırklareli": ["Lüleburgaz", "Babaeski", "Vize", "Pınarhisar", "Demirköy"],
    "Kocaeli": ["Gebze", "Dilovası", "İzmit", "Körfez", "Derince", "Gölcük", "Kartepe", "Darıca", "Çayırova", "Şekerpınar", "Başiskele", "GEBKİM"],
    "Bursa": ["Gemlik", "İnegöl", "Mudanya", "Mustafakemalpaşa", "Nilüfer", "Osmangazi", "Orhangazi", "Orhaneli", "Güzelyalı", "NOSAB"],
    "Yalova": ["Altınova", "Çiftlikköy", "Hersek"],
    "Balıkesir": ["Bandırma", "Edremit", "Ayvalık", "Gönen", "Susurluk"], "Çanakkale": ["Biga", "Lapseki", "Gelibolu"], "Sakarya": ["Adapazarı", "Hendek", "Karasu"],
    "İzmir": ["Aliağa", "Bergama", "Torbalı", "Kemalpaşa", "Menemen", "Çiğli", "Çeşme", "Alaçatı", "Uzundere", "STAR Rafineri"], "Aydın": ["Söke", "Kuşadası", "Nazilli", "Didim", "Buharkent", "Kuyucak"],
    "Manisa": ["Salihli", "Soma", "Akhisar", "Turgutlu"], "Denizli": ["Çal", "Honaz"],
    "Muğla": ["Bodrum", "Fethiye", "Marmaris", "Milas", "Dalaman"], "Mersin": ["Tarsus", "Silifke", "Erdemli", "Akkuyu", "Taşucu"], "Hatay": ["İskenderun", "Antakya", "Dörtyol"],
    "Adana": ["Ceyhan", "Yumurtalık", "Kozan"], "Şanlıurfa": ["Birecik", "Siverek", "Viranşehir"], "Antalya": ["Alanya", "Manavgat", "Kemer", "Gazipaşa", "Mahmutlar", "Korkuteli"],
    "Zonguldak": ["Çaycuma", "Kdz. Ereğli", "Karadeniz Ereğli"], "Kayseri": ["İncesu", "Melikgazi"], "Konya": ["Ilgın", "Sarayönü"], "Ankara": ["Kahramankazan", "Ankaport"],
    "Kütahya": ["Simav"], "Malatya": ["Darende"], "Samsun": ["Ladik", "Havza", "Vezirköprü", "İlkadım"], "Eskişehir": ["TÜRASAŞ", "İmişehir"],
    "Düzce": ["Akçakoca"], "Çorum": ["Sungurlu"], "Rize": ["Ayder", "İyidere"], "Ardahan": ["Çıldır"], "Elazığ": ["Hankendi"]
  };
  // Başka illerde de mahalle, köy ya da sıradan kelime olan adlar: yalnız kendi ilinin adı da geçiyorsa sayılır.
  const AMBIG = new Set(["kadıköy", "fatih", "saray", "vize", "kemer", "ergene", "havza", "ladik", "gönen", "çıldır", "karasu", "osmangazi", "çal", "kozan", "kuyucak", "körfez", "güzelyalı", "hersek", "uzundere", "ilkadım", "halkalı", "altınova"]);
  const COUNTRY = [["BG", "Bulgaristan", /bulgar/], ["RO", "Romanya", /roman(ia|ya)|rumen|constan[tţ]a|köstence/], ["GR", "Yunanistan", /greece|greek|yunan|hellenic/], ["CY", "Kıbrıs", /cyprus|kıbrıs/],
    ["BE", "Belçika", /belgi|belçika/], ["NL", "Hollanda", /dutch|netherlands|hollanda/], ["DE", "Almanya", /german|almanya/], ["GB", "Birleşik Krallık", /\buk\b|united kingdom|britain|british|ingiltere/],
    ["NO", "Norveç", /norw|norveç/], ["DK", "Danimarka", /denmark|danish|danimarka/], ["PL", "Polonya", /poland|polish|polonya/], ["IT", "İtalya", /\bital|i̇talya/], ["ES", "İspanya", /spain|spanish|ispanya/],
    ["FR", "Fransa", /france|french|fransa/], ["US", "ABD", /\bu\.?s\.?a?\b|united states|america|abd\b/], ["CN", "Çin", /china|chinese|\bçin\b/], ["IN", "Hindistan", /india|hindistan/],
    ["SA", "Suudi Arabistan", /saudi|suudi/], ["AE", "BAE", /\buae\b|emirates|abu dhabi|dubai/], ["EG", "Mısır", /egypt|mısır/], ["AZ", "Azerbaycan", /azerbai/], ["GE", "Gürcistan", /georgia|gürcistan/], ["HR", "Hırvatistan", /croatia|hırvat/], ["RS", "Sırbistan", /serbia|sırbistan/], ["UA", "Ukrayna", /ukrain/], ["RU", "Rusya", /russia|rusya/], ["IQ", "Irak", /\biraq|\birak\b/], ["LY", "Libya", /libya/], ["MA", "Fas", /morocco|\bfas\b/], ["QA", "Katar", /qatar|katar/], ["KZ", "Kazakistan", /kazak/], ["TM", "Türkmenistan", /turkmen|türkmen/], ["UZ", "Özbekistan", /uzbek|özbek/]];
  const CNAME = Object.fromEntries(COUNTRY.map(([c, n]) => [c, n]));
  const ISO3 = { BGR: "BG", ROU: "RO", GRC: "GR", CYP: "CY", TUR: "TR", BEL: "BE", NLD: "NL", DEU: "DE", POL: "PL" };

  const lc = s => String(s || "").toLocaleLowerCase("tr").replace(/i̇/g, "i").replace(/[’`´]/g, "'");
  const LTR = "a-zçğıöşüâîû0-9";
  const esc = w => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const rx = w => new RegExp("(^|[^" + LTR + "])" + esc(lc(w)) + "(?![" + LTR + "])");
  const CITY_REGION = {};
  REGIONS.forEach(([r, cs]) => cs.forEach(c => (CITY_REGION[c] = r)));
  const PROV = Object.keys(CITY_REGION).map(c => ({ c, p: rx(c), al: (ALIAS[c] || []).map(a => ({ a, r: rx(a), amb: AMBIG.has(lc(a)) })) }));
  // Şirket merkezi kalıpları: bunlar proje sahası değil
  const HQ = [
    /[^\s,.;]+'?(?:de|da|te|ta)(?:ki)? (?:bulunan|faaliyet gösteren|yerleşik|kurulu) /g,
    /[^\s,.;]+ merkezli /g,
    /[^\s,.;]+'?(?:nin|nın|nun|nün|in|ın|un|ün) [^.;]{0,60}?(?:yapan|tamamlayan|üstlenen|inşa eden) (?:şirket|firma|müteahhit)/g
  ];

  function provincesIn(text) {
    const t = lc(text), out = [], dist = {};
    for (const { c, p, al } of PROV) {
      const hasP = p.test(t);
      const hits = al.filter(x => x.r.test(t) && (!x.amb || hasP));
      if (hasP || hits.length) { out.push(c); const d = hits.find(x => !/^[A-ZÇĞİÖŞÜ]{3,}$/.test(x.a)); if (d) dist[c] = d.a; }
    }
    return { out, dist };
  }
  const stripHQ = text => HQ.reduce((t, r) => t.replace(r, " "), lc(text));

  /* locate({ reg, company, title, summary, country, province, district })
     → { scope, country, provinces[], district, region } */
  function locate(i) {
    const reg = i.reg || "tr";
    const all = [i.company, i.title, i.summary].filter(Boolean).join(" · ");
    if (i.province) {
      const c = Object.keys(CITY_REGION).find(x => lc(x) === lc(i.province));
      if (c) return { scope: "site", country: "TR", provinces: [c], district: i.district || null, region: CITY_REGION[c] };
    }
    const iso = i.country && (ISO3[i.country] || i.country);
    if ((iso && iso !== "TR") || reg !== "tr") {
      const t = lc(all);
      const c = iso && iso !== "TR" ? iso : (COUNTRY.find(([, , r]) => r.test(t)) || [null])[0];
      return { scope: "abroad", country: c, provinces: [], district: null, region: null };
    }
    let best = { out: [], dist: {} };
    for (const part of [i.company, stripHQ([i.title, i.summary].join(" · ")), all]) {
      if (!part) continue;
      const r = provincesIn(part);
      if (r.out.length) { best = r; break; }
    }
    const ps = best.out;
    if (!ps.length || ps.length > 4) return { scope: "national", country: "TR", provinces: [], district: null, region: null };
    const regs = [...new Set(ps.map(c => CITY_REGION[c]))];
    return { scope: "site", country: "TR", provinces: ps, district: ps.length === 1 ? best.dist[ps[0]] || null : null, region: regs.length === 1 ? regs[0] : null };
  }

  g.NPLoc = { REGIONS, CITY_REGION, ALIAS, COUNTRY_NAME: CNAME, locate, provincesIn };
})(typeof globalThis !== "undefined" ? globalThis : window);
