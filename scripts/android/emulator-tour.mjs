// Emülatörde açık COATNEWS WebView'ine Chrome DevTools protokolü ile bağlanır,
// ekranlar arasında gezer ve her ekranın gerçek cihaz görüntüsünü (adb screencap) alır.
// Kullanım: node scripts/android/emulator-tour.mjs <çıktı-klasörü>
import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";

const out = process.argv[2] || "shots";
mkdirSync(out, { recursive: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const adb = (...a) => execFileSync("adb", a, { encoding: "utf8" });

async function connect() {
  for (let i = 0; i < 40; i++) {
    try {
      const socks = adb("shell", "cat", "/proc/net/unix").match(/@webview_devtools_remote_\d+/g);
      if (socks) {
        adb("forward", "tcp:9222", "localabstract:" + socks[0].slice(1));
        const list = await (await fetch("http://127.0.0.1:9222/json")).json();
        const pg = list.find(p => p.type === "page" && p.webSocketDebuggerUrl);
        if (pg) return pg.webSocketDebuggerUrl;
      }
    } catch (_) {}
    await sleep(3000);
  }
  throw new Error("WebView hata ayıklama soketi bulunamadı");
}

const ws = new WebSocket(await connect());
await new Promise((r, j) => { ws.onopen = r; ws.onerror = j; });
let id = 0; const wait = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && wait.has(m.id)) { wait.get(m.id)(m); wait.delete(m.id); } };
const send = (method, params = {}) => new Promise(r => { const i = ++id; wait.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const js = async expr => { const r = await send("Runtime.evaluate", { expression: expr, awaitPromise: true, returnByValue: true }); return r.result && r.result.result && r.result.result.value; };

let n = 0, fails = 0;
async function shot(name) {
  await sleep(1800);
  const f = `${out}/${String(++n).padStart(2, "0")}-${name}.png`;
  try { execFileSync("bash", ["-c", `adb exec-out screencap -p > "${f}"`]); console.log("ekran:", f); }
  catch (e) { console.log("ekran alınamadı:", f, String(e.stderr || e.message).trim()); fails++; if (fails >= 3) throw new Error("emülatör yanıt vermiyor"); }
}

for (let i = 0; i < 20 && !(await js("!!window.NPApp")); i++) await sleep(1000);
await shot("acilis");
await sleep(2500);
await shot("onboarding");
await js(`NPApp.go("home", {}, { root: true })`);
await sleep(2500); // haberler Supabase'den yüklensin
await shot("ana-sayfa");
await js(`window.scrollBy({ top: 900, behavior: "smooth" })`);
await shot("ana-sayfa-kaydir");
await js(`(document.querySelector("[data-open]") || {}).click && document.querySelector("[data-open]").click()`);
await shot("haber-detay");
for (const t of ["sectors", "projects", "calc", "more"]) { await js(`NPApp.tab("${t}")`); await shot(t); }
await js(`NPApp.go("profile")`); await shot("profil");
await js(`NPApp.go("legal")`); await shot("gizlilik");
ws.close();
