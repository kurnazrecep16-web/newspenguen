// node tests/loc.test.mjs — konum çözücü testleri
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const src = readFileSync(new URL("../app/loc.js", import.meta.url), "utf8");
assert.equal(readFileSync(new URL("../supabase/functions/collect-news/loc.js", import.meta.url), "utf8"), src, "app/loc.js ile collect-news/loc.js aynı olmalı");
new Function(src)();
const { locate } = globalThis.NPLoc;
const T = [
  [{ company: "Samsun İlkadım Kadıköy Kentsel Dönüşüm Projesi – 1.925 konut", title: "Samsun İlkadım'da kentsel dönüşüm" }, "site", ["Samsun"], "İlkadım"],
  [{ company: "TOKİ – Konya Fatih Mahallesi 340 konut", title: "Konya'ya TOKİ müjdesi" }, "site", ["Konya"]],
  [{ company: "Burakcan İnşaat – Sivas'ta 6,8 milyar TL ihale kazandı", title: "Kocaeli’nin iki önemli kavşağını yapan şirket, Sivas’ta 6,8 milyar TL’lik ihale kazandı" }, "site", ["Sivas"]],
  [{ company: "", title: "Kocaeli’nin iki önemli kavşağını yapan şirket, Sivas’ta 6,8 milyar TL’lik ihale kazandı" }, "site", ["Sivas"]],
  [{ title: "Haldız İnşaat kamu ihalelerine Rize’deki 1,9 milyarlık konutları da ekledi", summary: "Kocaeli’de bulunan Haldız İnşaat TOKİ’nin Rize’deki 190 adetlik işyeri ihalesini aldı." }, "site", ["Rize"]],
  [{ title: "Isparta İmaj Mobilya’dan İzmir’e 250 milyon liralık dev fabrika yatırımı", summary: "Isparta merkezli İmaj Mobilya yatırım yapıyor." }, "site", ["Isparta", "İzmir"]],
  [{ company: "İmaj Mobilya – İzmir'de 250 milyon TL'lik yeni fabrika yatırımı", title: "Isparta İmaj Mobilya’dan İzmir’e" }, "site", ["İzmir"]],
  [{ company: "TN Maleik Petrokimya Fabrikası, Kocaeli Dilovası GEBKİM", title: "Maleik anhidrit üretimi başladı" }, "site", ["Kocaeli"], "Dilovası"],
  [{ company: "İBB – Bayrampaşa İsmetpaşa kentsel dönüşüm (546 konut + 27 ticari alan)" }, "site", ["İstanbul"], "Bayrampaşa"],
  [{ company: "Türkiye–Çin yenilenebilir enerji mutabakatı – 7.000 MW GES/RES", title: "Türkiye ile Çin arasında yatırım anlaşması" }, "national", []],
  [{ reg: "global", company: "Romanya Savunma Bakanlığı U.M. 02022 Constanta – emaye ve vernik alımı (TED)", title: "Romania – Enamels and glazes" }, "abroad", [], null, "RO"],
  [{ reg: "global", country: "BGR", title: "Bulgaria – Application work of anti-corrosive coatings" }, "abroad", [], null, "BG"],
  [{ reg: "global", title: "Vattenfall, CIP take FID for Phase 1 of Zeevonk offshore windfarm", summary: "Phase 1 of project will add more than 1 GW to Dutch offshore wind capacity" }, "abroad", [], null, "NL"],
  [{ province: "Bursa", district: "Nilüfer", title: "Boya alımı" }, "site", ["Bursa"], "Nilüfer"],
  [{ company: "TCDD/AYGM – Halkalı-Kapıkule Demiryolu, Halkalı-Ispartakule ve Ispartakule-Çerkezköy kesimleri" }, "site", ["İstanbul", "Edirne", "Tekirdağ"]],
  [{ title: "Saray dekorasyonunda yeni dönem" }, "national", []],
  [{ company: "Kdz. Ereğli Limanı – 298 m A Rıhtımı", title: "Kdz. Ereğli Limanı’na ilave yatırım" }, "site", ["Zonguldak"], "Kdz. Ereğli"],
];
let n = 0;
for (const [inp, scope, provs, dist, country] of T) {
  const r = locate(inp);
  try {
    assert.equal(r.scope, scope); assert.deepEqual([...r.provinces].sort(), [...provs].sort());
    if (dist !== undefined) assert.equal(r.district, dist);
    if (country) assert.equal(r.country, country);
    n++;
  } catch (e) { console.error("HATA", JSON.stringify(inp).slice(0, 90), "→", JSON.stringify(r)); process.exitCode = 1; }
}
console.log(n + "/" + T.length + " konum testi geçti");
