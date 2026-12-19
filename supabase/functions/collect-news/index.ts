// NEWSPENGUEN — RSS/API toplayıcı (Supabase Edge Function)
// Boya/kaplama haberleri + boya kullanacak potansiyel projeler. Ek kalite kontrolü: 6 saatlik Claude görevi hidden=true işaretler.
// v18 (2026-12-09): konum alanları (loc_scope, loc_country, loc_provinces, loc_district, loc_source): TED uygulama yeri, ilan.gov.tr ili,
// haberlerde loc.js (app/loc.js ile aynı) metin çözücüsü. 6 saatlik Claude görevi loc_source=regex satırları düzeltir.
// v17 (2026-12-09): Türkçe kaynaklar: Sanayi Gazetesi, SteelRadar, Emlakkulisi, Dünya Enerji Konseyi Türkiye, Ekonomist RSS; Ekonomi Gazetesi vb. için Bing site aramaları.
// v16 (2026-12-09): AkzoNobel/Axalta: Axalta basın bülteni RSS, EuropaWire (AkzoNobel bültenleri), CHEManager, American Coatings Association, PCI sektör haberleri RSS, Axanzo ve birleşme aramaları.
// v15 (2026-12-08): EKAP 429 verdiği için kapatıldı.
// v14 (2026-12-08): ilk çalışma sonrası: TED CPV genişletmesi geri alındı (yol işleri doldu), TED reg tespiti düzeltildi
// ("INFRASTRUCTURII" içindeki TUR), 403/404 veren Marine Log, Coatings World, turkchem çıkarıldı, EKAP istekleri seyrekleştirildi.
// v13 (2026-12-08): yeni kaynaklar: EKAP ve ilan.gov.tr (Türkiye ihaleleri), Riviera, Splash247, Marine Log, gCaptain,
// SeaNews Türkiye, Enerji Bakanlığı, PCI endüstriyel kaplama, Coatings World, Turkchem RSS'leri; TED'e köprü, liman ve santral CPV'leri.
// v12 (2026-12-08): PostgREST 1000 satır sınırı yüzünden mevcut kayıtlar eksik okunuyor, title_key çakışması tüm toplu
// eklemeyi düşürüyordu. Mevcut kayıtlar artık sayfalı okunuyor; toplu ekleme hata verirse satır satır deneniyor.
import { createClient } from "npm:@supabase/supabase-js@2";
import "./loc.js";

// deno-lint-ignore no-explicit-any
const NPLoc = (globalThis as any).NPLoc as { locate: (i: Record<string, unknown>) => { scope: string; country: string | null; provinces: string[]; district: string | null } };

type Feed = { id: string; url: string; src?: string; lang: "EN" | "TR"; reg?: "tr" | "global"; seg?: string; open?: boolean };

const GN = (q: string, tr: boolean) =>
  `https://www.bing.com/news/search?q=${encodeURIComponent(q)}&format=rss&count=50` +
  (tr ? "&setlang=tr&cc=TR&mkt=tr-TR" : "&setlang=en&cc=US&mkt=en-US");

const FEEDS: Feed[] = [
  ...([
    ["corp", ['"Jotun"', '"Hempel" coatings', '"AkzoNobel"', '"PPG" coatings', '"Sherwin-Williams"', '"Nippon Paint"', '"Kansai Paint"', '"Axalta"']],
    ["marine", ['"marine coatings"', 'antifouling', '"hull coating"']],
    ["prot", ['"protective coatings"', 'intumescent coating', '"anti-corrosion" coating', '"fire protection" coating steel']],
    ["powder", ['"powder coatings"', '"powder coating" plant']],
    ["deco", ['"decorative paints"', '"architectural coatings"']],
    ["corp", ['coatings acquisition', 'coatings "price increase"', 'paint plant investment', '"coatings" new plant']],
    ["prot", ['Turkey "steel plant"', 'Turkey "offshore wind"', 'Türkiye factory investment', 'Turkey refinery investment', 'Turkey bridge construction', '"steel structure" contract', '"offshore wind" foundation contract', 'refinery construction contract']],
    ["marine", ['Turkey shipyard', '"new shipyard"', 'shipyard order newbuild']],
    ["powder", ['"aluminium extrusion" plant', '"home appliance" plant investment']],
    ["corp", ['"Axanzo"', 'AkzoNobel Axalta merger', '"Axalta" coatings news', '"AkzoNobel" coatings news']],
  ] as [string, string[]][]).flatMap(([seg, qs], g) => qs.map((q, i) => ({ id: `bn-${seg}-${g}${i}`, url: GN(q, false), lang: "EN" as const, seg, open: true }))),
  ...([
    ["corp", ['Jotun Türkiye', 'Jotun boya', '"boya şirketi" satın alma', 'AkzoNobel Axalta birleşme', '"AkzoNobel" boya']],
    ["deco", ['"boya sektörü"', '"boya fabrikası"', '"Filli Boya"', '"DYO Boya"', '"Polisan" boya', '"Marshall Boya"', '"dekoratif boya"']],
    ["powder", ['"toz boya"', '"elektrostatik toz"']],
    ["marine", ['"gemi boyası"', 'tersane boya', '"karina boyası"']],
    ["marine", ['"gemi siparişi"', 'tersane yatırım', '"yeni gemi" inşa', 'römorkör inşa']],
    ["deco", ['"konut projesi"', 'TOKİ ihale', '"kentsel dönüşüm" proje', '"otel projesi"', '"hastane inşaatı"']],
    ["powder", ['"alüminyum profil" yatırım', '"beyaz eşya" fabrika', '"metal mobilya" fabrika']],
    ["prot", ['"fabrika yatırımı"', '"kapasite artışı" yatırım', '"ÇED olumlu"', 'YEKA ihale', '"RES projesi"', '"GES projesi"', '"köprü" ihale', '"çelik konstrüksiyon"', '"organize sanayi" yeni fabrika', 'rafineri yatırım', '"veri merkezi" yatırım', 'liman yatırımı',
      'Tekirdağ fabrika', 'Çerkezköy fabrika', 'Çorlu fabrika', 'Kırklareli yatırım', 'Lüleburgaz fabrika', 'Edirne yatırım', 'Hadımköy fabrika', 'Esenyurt fabrika', 'Silivri yatırım', 'Arnavutköy fabrika', 'Ergene OSB', 'Velimeşe OSB']],
    ["prot", ['"endüstriyel boya"', '"koruyucu boya"', '"boyama işi" ihale', '"boya işi" ihale', 'antikorozif boya', '"kumlama ve boya"', '"yangın yalıtım" boya', 'epoksi "zemin kaplama"', 'köprü boyama', 'boya Tekirdağ', 'boya Kırklareli', 'boya Edirne', '"boya" yatırım fabrika']],
    ["corp", ['site:ekonomigazetesi.com boya', 'site:ekonomigazetesi.com fabrika yatırım', 'site:steelradar.com çelik', 'site:ekonomist.com.tr boya', 'site:sanayigazetesi.com.tr boya', 'site:sanayigazetesi.com.tr fabrika yatırımı', 'site:emlakkulisi.com proje inşaat']],
  ] as [string, string[]][]).flatMap(([seg, qs], g) => qs.map((q, i) => ({ id: `bn-tr-${seg}-${g}${i}`, url: GN(q, true), lang: "TR" as const, reg: "tr" as const, seg, open: true }))),
  { id: "eurocoat", url: "https://www.european-coatings.com/feed/", src: "European Coatings", lang: "EN" },
  { id: "pci", url: "https://www.pcimag.com/rss/topic/2646-breaking-news", src: "PCI Magazine", lang: "EN" },
  { id: "hellenic", url: "https://www.hellenicshippingnews.com/feed/", src: "Hellenic Shipping News", lang: "EN" },
  { id: "cyprusship", url: "https://cyprusshippingnews.com/feed/", src: "Cyprus Shipping News", lang: "EN" },
  { id: "pvmag", url: "https://www.pv-magazine.com/feed/", src: "pv magazine", lang: "EN" },
  { id: "offshore", url: "https://www.offshore-energy.biz/feed/", src: "Offshore Energy", lang: "EN" },
  { id: "offshorewind", url: "https://www.offshorewind.biz/feed/", src: "offshoreWIND.biz", lang: "EN" },
  { id: "mining", url: "https://www.mining.com/feed/", src: "MINING.COM", lang: "EN" },
  { id: "ekonomim", url: "https://www.ekonomim.com/rss", src: "Ekonomim", lang: "TR", reg: "tr" },
  { id: "dunya", url: "https://www.dunya.com/rss", src: "Dünya", lang: "TR", reg: "tr" },
  { id: "aa-ekonomi", url: "https://www.aa.com.tr/tr/rss/default?cat=ekonomi", src: "Anadolu Ajansı", lang: "TR", reg: "tr" },
  { id: "denizhaber", url: "https://www.denizhaber.net/rss", src: "Deniz Haber", lang: "TR", reg: "tr" },
  // v13 eklemeleri (Riviera: atıf "Riviera Maritime Media Ltd." kaynak alanında, logo kullanılmaz)
  { id: "riviera-ship", url: "https://www.rivieramm.com/Syndication/DF.cfm?f=12&ft=10&", src: "Riviera Maritime Media Ltd.", lang: "EN" },
  { id: "riviera-offshore", url: "https://www.rivieramm.com/Syndication/DF.cfm?f=18&ft=10&", src: "Riviera Maritime Media Ltd.", lang: "EN" },
  { id: "riviera-owind", url: "https://www.rivieramm.com/Syndication/DF.cfm?f=6&ft=10&", src: "Riviera Maritime Media Ltd.", lang: "EN" },
  { id: "riviera-ports", url: "https://www.rivieramm.com/Syndication/DF.cfm?f=19&ft=10&", src: "Riviera Maritime Media Ltd.", lang: "EN" },
  { id: "splash", url: "https://splash247.com/feed/", src: "Splash247", lang: "EN" },
  { id: "gcaptain", url: "https://gcaptain.com/feed/", src: "gCaptain", lang: "EN" },
  { id: "seanews", url: "https://www.seanews.com.tr/rss.xml", src: "SeaNews Türkiye", lang: "EN" },
  { id: "enerji-haber", url: "https://enerji.gov.tr/RSS/17?t=1", src: "Enerji ve Tabii Kaynaklar Bakanlığı", lang: "TR", reg: "tr" },
  { id: "enerji-duyuru", url: "https://enerji.gov.tr/RSS/15?t=1", src: "Enerji ve Tabii Kaynaklar Bakanlığı", lang: "TR", reg: "tr" },
  { id: "pci-industrial", url: "https://www.pcimag.com/rss/topic/2634", src: "PCI Magazine", lang: "EN" },
  // v16 eklemeleri: AkzoNobel-Axalta birleşmesini yayınlayan kaynaklar (Recep, 09.12.2026)
  { id: "axalta-ir", url: "https://api.client.notified.com/api/rss/publish/view/41984?type=press", src: "Axalta", lang: "EN" },
  { id: "europawire", url: "https://news.europawire.eu/feed/", src: "EuropaWire", lang: "EN" },
  { id: "chemanager", url: "https://chemanager-online.com/en/rss/type/news/", src: "CHEManager", lang: "EN" },
  { id: "aca", url: "https://www.paint.org/feed/", src: "American Coatings Association", lang: "EN" },
  { id: "pci-industry", url: "https://www.pcimag.com/rss/topic/2648", src: "PCI Magazine", lang: "EN" },
  // v17 eklemeleri: Türkçe kaynaklar (Recep, 09.12.2026). Sanayi Gazetesi ve SteelRadar RSS 403, Emlakkulisi 523 verdi;
  // bu siteler Bing site aramasıyla alınıyor.
  { id: "wec-tr", url: "https://www.worldenergy.org.tr/cat/energy-news/feed/", src: "Dünya Enerji Konseyi Türkiye", lang: "TR", reg: "tr" },
  { id: "ekonomist", url: "https://www.ekonomist.com.tr/rss", src: "Ekonomist", lang: "TR", reg: "tr" },
];

// Türkiye ihale kaynakları: anahtarsız, sitelerin kendi arama arka uçları (resmi açık API değil). Seyrek istek atılır.
// EKAP, Supabase sunucularından gelen her isteğe ilk denemede HTTP 429 veriyor (08.12.2026, iki çalışmada da).
// Bu yüzden kapalı; terim eklenirse yeniden çalışır. Kamu ihaleleri ilan.gov.tr ve 6 saatlik görevin aramasıyla geliyor.
const EKAP_TERMS: string[] = [];
const ILAN_TERMS = ["boya", "boyama", "kumlama", "antikorozif", "çelik konstrüksiyon"];
const TENDER_FEEDS = new Set(["ted", "ekap", "ilan"]);
const tenderSeg = (t: string) => /gemi|tersane|r[öo]mork[öo]r|iskele|r[ıi]ht[ıi]m|liman|yat /i.test(t) ? "marine" : /toz boya|elektrostatik/i.test(t) ? "powder" : /okul|hastane|konut|bina|lojman|cami|yurt|i[çc] cephe|d[ıi][şs] cephe|badana/i.test(t) ? "deco" : /\bres\b|\bges\b|santral|trafo|enerji|iletim/i.test(t) ? "energy" : "prot";
const dmy = (d: Date) => `${String(d.getUTCDate()).padStart(2, "0")}.${String(d.getUTCMonth() + 1).padStart(2, "0")}.${d.getUTCFullYear()}`;
const isoOf = (s: string) => { const m = (s || "").match(/(\d{2})\.(\d{2})\.(\d{4})/); if (m) return `${m[3]}-${m[2]}-${m[1]}`; const t = Date.parse(s); return isNaN(t) ? "" : new Date(t).toISOString().slice(0, 10); };
const BROWSER = { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36", "Accept-Language": "tr-TR,tr;q=0.9" };

const REGION = /tekirda[gğ]|[çc]erkezk[öo]y|[çc]orlu|ergene|kapakl[ıi]|muratl[ıi]|malkara|hayrabolu|k[ıi]rklareli|l[üu]leburgaz|babaeski|edirne|ke[şs]an|ipsala|uzunk[öo]pr[üu]|enez|saros|trakya|thrace|had[ıi]mk[öo]y|esenyurt|beylikd[üu]z[üu]|silivri|[çc]atalca|arnavutk[öo]y|ba[şs]ak[şs]ehir|ikitelli|avc[ıi]lar|b[üu]y[üu]k[çc]ekmece|sultangazi|esenler|ba[ğg]c[ıi]lar/i;
const REGION_FALSE = /edirne ?(kap[ıi]|y[öo]n|istikamet|yolu|asfalt|caddesi)|edirne-?istanbul|istanbul-?edirne/gi;
const isRegion = (t: string) => REGION.test(t.replace(REGION_FALSE, " "));
const TRWORDS = /t[üu]rkiye|turkey|turkish|türk|istanbul|İstanbul|ankara|izmir|kocaeli|bursa|tuzla|yalova/i;
const SEGRX: [string, RegExp][] = [
  ["powder", /powder coat|toz boya|elektrostatik/i],
  ["marine", /marine coat|antifoul|hull|shipyard|ship ?build|newbuild|dry ?dock|vessel|tanker|bulk carrier|tugboat|tersane|gemi in[şs]a|gemi sipari|karina|yacht/i],
  ["deco", /decorative|architectural coat|interior paint|exterior paint|wall paint|\bdiy\b|paint store|dekoratif|i[çc] cephe|d[ıi][şs] cephe|filli boya|marshall boya|\bdyo\b|polisan|betek|bianca boya|permolit/i],
  ["prot", /protective coat|corros|korozyon|intumescent|fire protection|yang[ıi]n koruma|steel|[çc]elik|bridge|k[öo]pr[üu]|viyad[üu]k|wind|r[üu]zgar|\bres\b|solar|\bges\b|offshore|pipeline|boru hatt|refiner|rafineri|\blng\b|storage tank|power plant|santral|substation|trafo|liman|railway|demiryolu|plant|fabrika|tesis|\bosb\b|[çc]ed|yat[ıi]r[ıi]m|ihale|tender/i],
  ["corp", /jotun|hempel|akzo|\bppg\b|sherwin|nippon paint|kansai|axalta|basf coat|tikkurila|chugoku|international paint/i],
];
const PAINT=/(^|[^a-zçğıöşü])(boya(?!bat)|boyama|boyan|kaplama|vernik|astar boya|epoksi|epoxy|poli[üu]retan|polyurethane|toz boya|elektrostatik|korozyon|antikoroz|galvaniz|intumescent|int[üu]mesan|yang[ıi]n yal[ıi]t|kumlama|antifoul|paint|coating|coatings|primer|varnish|lacquer|corrosion|anti-corrosi|fireproof|fire protection coat|powder coat|hull coat|marine coat|protective coat|hempa|hempaguard|jotachar|jotamastic|penguard|hardtop|seaforce|chartek|interchar|interseal|steelguard|firetex|jotun|hempel|akzo ?nobel|international paint|\bppg\b|sherwin|nippon paint|kansai|axalta|chugoku|tikkurila|teknos|carboline|rpm international|benjamin moore|asian paints|berger paints|dulux|filli|betek|\bdyo\b|polisan|marshall|dekoratif|decorative paint|permolit|bianca boya)/i;
const PAINTSRC=/european coatings|american coatings|pci magazine|coatings world|turkchem|ted \(eu tenders\)|coatings t[üu]rkiye|paint ?square|ampp/i;
const PSIG=/yat[ıi]r[ıi]m|fabrika|tesis|in[şs]a|temel at|ihale|proje|kapasite art|sipari[şs]|kuracak|kurulacak|a[çc][ıi]ld[ıi]|a[çc][ıi]l[ıi][şs]|[çc]ed (olumlu|s[üu]re)|invest|new plant|construction|to build|groundbreak|order(s|ed)? for|contract|tender|expan|commission|newbuild|launch(es|ed) construction/i;
const PTYPE: [string, RegExp][] = [
 ["marine",/tersane|gemi|yat in[şs]a|yacht|shipyard|vessel|ship ?order|newbuild|tugboat|r[öo]mork[öo]r|feribot|ferry|tanker|bulk carrier|dry ?dock|havuz/i],
 ["powder",/al[üu]minyum|aluminium|aluminum|profil|extrusion|beyaz e[şs]ya|white goods|appliance|metal mobilya|radyat[öo]r|raf sistem|otomotiv yan sanayi|auto parts|jant/i],
 ["deco",/konut|toki|kentsel d[öo]n[üu][şs][üu]m|\bavm\b|al[ıi][şs]veri[şs] merkezi|otel|hastane|rezidans|housing|residential|apartment|hotel|hospital|shopping mall|okul binas/i],
 ["prot",/[çc]elik|k[öo]pr[üu]|viyad[üu]k|santral|\bres\b|\bges\b|r[üu]zgar|g[üu]ne[şs] enerj|rafineri|\btank|liman|terminal|boru hatt|demiryolu|metro|havaliman|fabrika|[üu]retim tesis|sanayi tesis|\bosb\b|[çc]imento|maden (ocağ|sahas|tesis|yat)|madencilik (yat|tesis)|\blng\b|trafo|veri merkezi (yat|in[şs]a|kur|projesi)|depolama tesis|steel|bridge|power plant|wind (farm|turbine|project)|offshore wind|solar (plant|farm|project|pv)|\bpv\b|yeka|refiner|pipeline|\bport\b|railway|cement|substation|data cent(er|re) (construction|campus|project)|mine (construction|development)|smelter|petrochem|petrokimya/i],
];
const projSeg = (t: string): string | null => { if (!PSIG.test(t)) return null; for (const [s, rx] of PTYPE) if (rx.test(t)) return s; return null; };
const COATING = /coat|paint|boya|kaplama|antifoul|intumescent|corros|korozyon/i;
const BLOCK = /market size|market share|cagr|forecast 20\d\d|market report|market research|market analysis|pazar b[üu]y[üu]kl[üu][ğg][üu]|bur[çc] yorum|horoscope|cinayet|trafik kazas|[öo]ld[üu]r[üu]ld|hayat[ıi]n[ıi] kaybett|explosion|killed|patlama|yaral[ıi]|atand[ıi]|atama |seminer|gala |takeaways|for long-term investors|price target|stock (advances|falls|rises|jumps)|shares (rise|fall|jump)|earnings call transcript|hisse (senedi|fiyat)|ma[çc] sonu|workers? died|trafi[ğg]e kapa|ula[şs][ıi]ma kapa|yol(lar)?[ıi]? kapan|kapanacak|kapat[ıi]lacak|trafik d[üu]zenlemesi|alternatif g[üu]zerg|sefer(ler)?i? (iptal|yap[ıi]lmayacak)|road closure|lane closure|bitcoin|kripto|crypto|blockchain|tepki|protesto|protest|uyar[ıi]s[ıi]|itiraz|kura [çc]ekim|kura sonu[çc]|hak sahipli|ba[şs]vurular[ıi]? (ne zaman|nas[ıi]l|ba[şs]lad[ıi])/i;
const BIG = /\d[\d.,]*\s?(mw|gw|mwp|gwh|million|milyon|billion|milyar|bn|mn)\b|[$€£]\s?\d|\d\s?[$€£]|usd|eur\b/i;
const BLOCKSRC = /openpr|ein ?presswire|market\.us|marketsandmarkets|mordor|fact\.mr|researchandmarkets|globenewswire|digital journal|tradingview|investing\.com|cointelegraph|foreks/i;

const KIND: [string, RegExp][] = [
  ["tender", /tender|ihale|contract award|s[öo]zle[şs]me imzala/i],
  ["finance", /\bloan\b|financing|kredi|\bebrd\b|world bank|d[üu]nya bankas[ıi]|\beib\b|\bifc\b/i],
  ["deal", /acqui|merger|takeover|sat[ıi]n al|birle[şs]me|agreement|anla[şs]ma|devral/i],
  ["investment", /invest|expan|new plant|capacity|yat[ıi]r[ıi]m|fabrika|kapasite|yeni tesis|groundbreak|temel at/i],
  ["policy", /regulation|y[öo]netmelik|resm[iî] gazete|kanun|ministry|bakanl[ıi][ğk]/i],
];

const dec = (s: string) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
  .replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#0?39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");
const strip = (s: string) => dec(dec(s)).replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const tag = (x: string, t: string) => { const m = x.match(new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`, "i")); return m ? m[1] : ""; };
const norm = (s: string) => s.toLocaleLowerCase("tr").replace(/[^a-z0-9ğüşıöç]+/g, " ").trim().slice(0, 80);

// Yakın tekrar: başlık kelime kökleri (ilk 5 harf) en az 3 ortak ve küçük kümenin %60'ı
const stems = (t: string) => new Set(norm(t).split(" ").filter((w) => w.length >= 4).map((w) => w.slice(0, 5)));
const nearDup = (a: Set<string>, b: Set<string>) => { let c = 0; for (const w of a) if (b.has(w)) c++; return c >= 3 && c / Math.min(a.size, b.size) >= 0.6; };

async function hash(s: string) {
  const b = await crypto.subtle.digest("SHA-1", new TextEncoder().encode(s));
  return Array.from(new Uint8Array(b)).slice(0, 8).map((x) => x.toString(16).padStart(2, "0")).join("");
}

// PostgREST tek seferde en fazla 1000 satır döndürür: tüm tabloyu sayfa sayfa oku.
// deno-lint-ignore no-explicit-any
async function fetchAll(page: (from: number, to: number) => PromiseLike<{ data: any[] | null; error: unknown }>) {
  // deno-lint-ignore no-explicit-any
  const out: any[] = [];
  for (let from = 0; ; from += 1000) {
    const { data, error } = await page(from, from + 999);
    if (error) throw new Error("okuma hatası: " + JSON.stringify(error));
    out.push(...(data || []));
    if (!data || data.length < 1000) break;
  }
  return out;
}

function parse(xml: string) {
  const out: { title: string; link: string; date: string; desc: string; source: string }[] = [];
  const blocks = xml.match(/<item[\s>][\s\S]*?<\/item>/gi) || xml.match(/<entry[\s>][\s\S]*?<\/entry>/gi) || [];
  for (const b of blocks) {
    let link = strip(tag(b, "link"));
    if (!link) { const m = b.match(/<link[^>]*href="([^"]+)"/i); link = m ? m[1] : ""; }
    try { const u = new URL(dec(link)); if (u.hostname.endsWith("bing.com") && u.searchParams.get("url")) link = u.searchParams.get("url")!; } catch { /* */ }
    out.push({
      title: strip(tag(b, "title")),
      link: dec(link),
      date: strip(tag(b, "pubDate") || tag(b, "published") || tag(b, "updated") || tag(b, "dc:date")),
      desc: strip(tag(b, "description") || tag(b, "summary") || tag(b, "content")),
      source: strip(tag(b, "source") || tag(b, "News:Source")),
    });
  }
  return out;
}

Deno.serve(async () => {
  const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const cutoff = Date.now() - 30 * 864e5;
  const report: Record<string, unknown> = {};
  const rows: Record<string, unknown>[] = [];
  const seen = new Set<string>();

  const one = async (f: Feed) => {
    try {
      const r = await fetch(f.url, { headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36", Accept: "application/rss+xml, application/xml, text/xml, */*" }, signal: AbortSignal.timeout(15000) });
      if (!r.ok) { report[f.id] = `HTTP ${r.status}`; return; }
      const items = parse(await r.text());
      let kept = 0;
      for (const it of items) {
        const t = Date.parse(it.date);
        if (!it.title || !it.link || isNaN(t) || t < cutoff || t > Date.now() + 864e5) continue;
        const title = it.title, source = it.source || f.src || "";
        let summary = it.desc;
        if (norm(summary).startsWith(norm(title).slice(0, 40))) summary = "";
        if (summary.length > 240) summary = summary.slice(0, 237).replace(/\s+\S*$/, "") + "…";
        const text = `${title} ${summary}`;
        if (BLOCK.test(text) || BLOCKSRC.test(source) || BLOCKSRC.test(it.link)) continue;
        const isPaint = PAINT.test(`${title} ${source}`) || PAINTSRC.test(source);
        const pSeg = isPaint ? null : projSeg(text);
        if (!isPaint && !pSeg) continue;
        if (pSeg && f.reg !== "tr" && !TRWORDS.test(text) && !BIG.test(text)) continue;
        let seg = pSeg || SEGRX.find(([, rx]) => rx.test(text))?.[0];
        if (!seg) { if (!f.open) continue; seg = f.seg!; }
        const key = norm(title);
        if (!key || seen.has(key)) continue; seen.add(key);
        const lang = f.lang === "TR" || /[ğşıİ]/.test(title) ? "TR" : "EN";
        const reg = f.reg === "tr" || lang === "TR" || TRWORDS.test(text) ? "tr" : "global";
        rows.push({
          id: "rss-" + await hash(it.link), seg, reg, lang,
          kind: KIND.find(([, rx]) => rx.test(text))?.[0] ?? null,
          star: isRegion(text), title, summary, source: source || "—",
          date: new Date(t).toISOString().slice(0, 10), url: it.link, feed: f.id, title_key: key, project: !isPaint,
        });
        kept++;
      }
      report[f.id] = `${items.length} okundu / ${kept} alındı`;
    } catch (e) { report[f.id] = "HATA: " + String((e as Error).message || e).slice(0, 80); }
  };
  for (let i = 0; i < FEEDS.length; i += 6) await Promise.all(FEEDS.slice(i, i + 6).map(one));

  try {
    const since = new Date(cutoff).toISOString().slice(0, 10).replace(/-/g, "");
    const tedQ = (extra: string[]) => fetch("https://api.ted.europa.eu/v3/notices/search", {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(20000),
      body: JSON.stringify({ query: `classification-cpv IN (45442200 45442120 45442110 45442100 44810000) AND place-of-performance IN (BGR GRC ROU TUR CYP) AND publication-date>=${since}`,
        fields: ["publication-number", "notice-title", "publication-date", "deadline-receipt-tender-date-lot", "buyer-name", "classification-cpv", ...extra], limit: 100 }),
    });
    // Uygulama yeri (ülke) ve alıcı şehri; API bu alanları reddederse eski alan listesiyle yeniden sorulur.
    let r = await tedQ(["place-of-performance", "buyer-city"]);
    if (!r.ok) { report["ted_alan"] = `HTTP ${r.status}, konum alanları olmadan denendi`; r = await tedQ([]); }
    const j = await r.json(); let kept = 0;
    for (const n of j.notices || []) {
      const nt = n["notice-title"] || {}; const full = (nt.eng || nt.ENG || Object.values(nt)[0] || "") as string; const title = full.split(" – ").slice(0, 2).join(" – ");
      if (!title) continue;
      const dl = ((n["deadline-receipt-tender-date-lot"] || [])[0] || "").slice(0, 10);
      if (dl && Date.parse(dl) < Date.now()) continue;
      const cpv = (n["classification-cpv"] || []).join(" ");
      const buyer = Object.values(n["buyer-name"] || {})[0] as string[] | undefined;
      const key = norm(title + " " + n["publication-number"]); if (seen.has(key)) continue; seen.add(key);
      const pop = JSON.stringify(n["place-of-performance"] || "").match(/\b(BGR|GRC|ROU|TUR|CYP)\b/)?.[1] || null;
      const bcity = (Object.values(n["buyer-city"] || {})[0] as string[] | undefined)?.[0] || null;
      rows.push({ loc_country: pop, loc_district: bcity, loc_source: pop ? "tender_field" : null, id: "ted-" + n["publication-number"], seg: /45442200|45442120|45442110/.test(cpv) ? "prot" : "deco", reg: /"TUR"/.test(JSON.stringify(n)) ? "tr" : "global", lang: "EN", kind: "tender", star: false,
        title, summary: [buyer?.[0] ? `Buyer: ${buyer[0]}` : "", dl ? `Deadline: ${dl}` : "", `Notice ${n["publication-number"]}`].filter(Boolean).join(" · "), source: "TED (EU tenders)", date: (n["publication-date"] || "").slice(0, 10),
        url: `https://ted.europa.eu/en/notice/-/detail/${n["publication-number"]}`, feed: "ted", title_key: key, deadline: dl || null, project: false });
      kept++;
    }
    report["ted"] = `${(j.notices || []).length} okundu / ${kept} alındı`;
  } catch (e) { report["ted"] = "HATA: " + String(e).slice(0, 80); }

  // EKAP: ihale adında arama, ihale tarihi bugünden sonra olanlar
  {
    let read = 0, kept = 0; const errs: string[] = [];
    const today = dmy(new Date());
    for (const term of EKAP_TERMS) {
      try {
        const r = await fetch("https://ekapv2.kik.gov.tr/b_ihalearama/api/Ihale/GetListByParameters", {
          method: "POST", signal: AbortSignal.timeout(20000),
          headers: { ...BROWSER, Accept: "application/json", "Content-Type": "application/json", "api-version": "v1", Origin: "https://ekapv2.kik.gov.tr", Referer: "https://ekapv2.kik.gov.tr/ekap/search" },
          body: JSON.stringify({ searchText: term, filterType: null, ikNdeAra: false, ihaleAdindaAra: true, ihaleIlanindaAra: false, teknikSartnamedeAra: false, idariSartnamedeAra: false, benzerIsMaddesindeAra: false, isinYapilacagiYerMaddesindeAra: false, nitelikTurMiktarMaddesindeAra: false, ihaleBilgilerindeAra: false, sozlesmeTasarisindaAra: false, teklifCetvelindeAra: false,
            searchType: "GirdigimGibi", iknYili: null, iknSayi: null, ihaleTarihSaatBaslangic: today, ihaleTarihSaatBitis: null, ilanTarihSaatBaslangic: null, ilanTarihSaatBitis: null,
            yasaKapsami4734List: [], ihaleTuruIdList: [], ihaleUsulIdList: [], ihaleUsulAltIdList: [], ihaleIlIdList: [], ihaleDurumIdList: [], idareIdList: [], ihaleIlanTuruIdList: [], teklifTuruIdList: [], asiriDusukTeklifIdList: [], istisnaMaddeIdList: [], okasBransKodList: [], okasBransAdiList: [], titubbKodList: [], gmdnKodList: [],
            orderBy: "ihaleTarihi", siralamaTipi: "desc", paginationSkip: 0, paginationTake: 50 }),
        });
        if (!r.ok) { errs.push(`${term}: HTTP ${r.status}`); continue; }
        const j = await r.json();
        for (const n of j.list || []) {
          read++;
          const title = strip(String(n.ihaleAdi || "")), ikn = String(n.ikn || "");
          if (!title || !ikn || BLOCK.test(title)) continue;
          const key = norm(title + " " + ikn); if (seen.has(key)) continue; seen.add(key);
          const il = String(n.ihaleIlAdi || ""), dl = isoOf(String(n.ihaleTarihSaat || ""));
          if (dl && Date.parse(dl) < Date.now() - 864e5) continue;
          rows.push({ id: "ekap-" + ikn.replace(/[^0-9a-z]+/gi, "-"), seg: tenderSeg(title), reg: "tr", lang: "TR", kind: "tender", star: isRegion(`${title} ${il}`),
            title, summary: [n.idareAdi ? `İdare: ${strip(String(n.idareAdi))}` : "", il, dl ? `İhale tarihi: ${dl}` : "", `İKN ${ikn}`].filter(Boolean).join(" · "), source: "EKAP",
            date: new Date().toISOString().slice(0, 10), url: `https://ekapv2.kik.gov.tr/ekap/search#ikn=${encodeURIComponent(ikn)}`, feed: "ekap", title_key: key, deadline: dl || null, project: false });
          kept++;
        }
      } catch (e) { errs.push(`${term}: ${String((e as Error).message || e).slice(0, 60)}`); }
      await new Promise((res) => setTimeout(res, 4000));
    }
    report["ekap"] = `${read} okundu / ${kept} alındı` + (errs.length ? " · " + errs.slice(0, 3).join("; ") : "");
  }

  // ilan.gov.tr (Basın İlan Kurumu): başlıkta arama, ilan türü 3 = ihale, son 30 gün
  {
    let read = 0, kept = 0; const errs: string[] = [];
    for (const term of ILAN_TERMS) {
      try {
        const r = await fetch("https://www.ilan.gov.tr/api/api/services/app/Ad/AdsByFilter", {
          method: "POST", signal: AbortSignal.timeout(20000),
          headers: { ...BROWSER, accept: "text/plain", "content-type": "application/json-patch+json", origin: "https://www.ilan.gov.tr", referer: "https://www.ilan.gov.tr/ilan/tum-ilanlar", "x-request-origin": "IGT-UI", "x-requested-with": "XMLHttpRequest" },
          body: JSON.stringify({ keys: { t: [term], ats: [3], ppdmin: [dmy(new Date(cutoff))] }, skipCount: 0, maxResultCount: 50 }),
        });
        if (!r.ok) { errs.push(`${term}: HTTP ${r.status}`); continue; }
        const j = await r.json();
        for (const a of j?.result?.ads || []) {
          read++;
          const title = strip(String(a.title || "")), path = String(a.urlStr || "");
          if (!title || !path || a.isArchived || BLOCK.test(title) || /histokimya|laboratuvar|boyama seti|sa[çc] boya|asans[öo]r/i.test(title)) continue;
          const key = norm(title + " " + (a.adNo || a.id)); if (seen.has(key)) continue; seen.add(key);
          const city = String(a.addressCityName || ""), date = isoOf(String(a.publishStartDate || "")) || new Date().toISOString().slice(0, 10);
          rows.push({ loc_province: city || null, loc_district: a.addressCountyName ? String(a.addressCountyName) : null, id: "ilan-" + String(a.id || a.adNo), seg: tenderSeg(title), reg: "tr", lang: "TR", kind: "tender", star: isRegion(`${title} ${city} ${a.addressCountyName || ""}`),
            title, summary: [a.advertiserName ? `İdare: ${strip(String(a.advertiserName))}` : "", [city, a.addressCountyName].filter(Boolean).join(" / "), a.adNo ? `İlan ${a.adNo}` : ""].filter(Boolean).join(" · "), source: "ilan.gov.tr",
            date, url: path.startsWith("http") ? path : "https://www.ilan.gov.tr" + (path.startsWith("/") ? "" : "/") + path, feed: "ilan", title_key: key, project: false });
          kept++;
        }
      } catch (e) { errs.push(`${term}: ${String((e as Error).message || e).slice(0, 60)}`); }
      await new Promise((res) => setTimeout(res, 800));
    }
    report["ilan"] = `${read} okundu / ${kept} alındı` + (errs.length ? " · " + errs.slice(0, 3).join("; ") : "");
  }

  // Tüm mevcut kayıtlar (title_key tekil kısıtı tüm tabloda geçerli, tarih filtresi yok)
  const ex = await fetchAll((a, b) => sb.from("news_items").select("id,title_key,title").order("id").range(a, b));
  report["mevcut"] = ex.length;
  const exId = new Set(ex.map((x) => x.id)), exKey = new Set(ex.map((x) => x.title_key));
  const pool = ex.map((x) => stems(x.title));
  let dups = 0;
  const fresh = rows.filter((x) => {
    if (exId.has(x.id as string) || exKey.has(x.title_key as string)) return false;
    if (TENDER_FEEDS.has(x.feed as string)) return true;
    const st = stems(x.title as string);
    if (pool.some((p) => nearDup(st, p))) { dups++; return false; }
    pool.push(st); return true;
  });
  report["tekrar_atlandi"] = dups;
  // Konum: yapılandırılmış alan varsa o, yoksa metin çözücüsü (app/loc.js ile aynı kurallar)
  for (const x of fresh) {
    const iso3 = x.loc_country as string | null, prov = x.loc_province as string | null;
    const L = NPLoc.locate({ reg: x.reg, company: "", title: x.title, summary: x.summary, country: iso3, province: prov, district: x.loc_district });
    const ISO2: Record<string, string> = { BGR: "BG", GRC: "GR", ROU: "RO", TUR: "TR", CYP: "CY" };
    x.loc_scope = L.scope; x.loc_country = L.country || (iso3 ? ISO2[iso3] : null);
    x.loc_provinces = L.provinces.length ? L.provinces : null;
    x.loc_district = (x.loc_district as string | null) || L.district;
    x.loc_source = prov || x.loc_source === "tender_field" ? "tender_field" : "regex";
    delete x.loc_province;
  }
  const ids = new Set<string>(), keys = new Set<string>();
  const uniq = fresh.filter((x) => !ids.has(x.id as string) && !keys.has(x.title_key as string) && ids.add(x.id as string) && keys.add(x.title_key as string));
  let inserted = 0, failed = 0;
  for (let i = 0; i < uniq.length; i += 200) {
    const batch = uniq.slice(i, i + 200);
    const { data, error } = await sb.from("news_items").upsert(batch, { onConflict: "id", ignoreDuplicates: true }).select("id");
    if (!error) { inserted += data?.length ?? 0; continue; }
    report["db"] = error.message;
    // Toplu ekleme düştüyse tek tek dene: bir çakışma diğer haberleri engellemesin
    for (const row of batch) {
      const { data: d1, error: e1 } = await sb.from("news_items").upsert(row, { onConflict: "id", ignoreDuplicates: true }).select("id");
      if (e1) failed++; else inserted += d1?.length ?? 0;
    }
  }
  report["eklenemedi"] = failed;
  const all = await fetchAll((a, b) => sb.from("news_items").select("id,title,summary,feed,source,project,reg,star").order("id").range(a, b));
  const bad = all.filter((x) => BLOCK.test(`${x.title} ${x.summary}`) || BLOCKSRC.test(x.source || "") || (!TENDER_FEEDS.has(x.feed) && !PAINTSRC.test(x.source || "") && !PAINT.test(`${x.title} ${x.source}`) && !projSeg(`${x.title} ${x.summary}`)) || (x.project && x.reg === "global" && !BIG.test(`${x.title} ${x.summary}`)) || (x.feed === "ted" && / – .* – /.test(x.title))).map((x) => x.id);
  for (let i = 0; i < bad.length; i += 100) await sb.from("news_items").delete().in("id", bad.slice(i, i + 100));
  report["temizlendi"] = bad.length;
  const badSet = new Set(bad);
  const unstar = all.filter((x) => x.star && !badSet.has(x.id) && !isRegion(`${x.title} ${x.summary}`)).map((x) => x.id);
  for (let i = 0; i < unstar.length; i += 100) await sb.from("news_items").update({ star: false }).in("id", unstar.slice(i, i + 100));
  report["bolge_duzeltildi"] = unstar.length;
  await sb.from("news_items").delete().lt("date", new Date(Date.now() - 90 * 864e5).toISOString().slice(0, 10));
  await sb.from("feed_runs").insert({ candidates: rows.length, inserted, report });
  return new Response(JSON.stringify({ candidates: rows.length, inserted, report }, null, 1), { headers: { "Content-Type": "application/json" } });
});
