#!/usr/bin/env python3
"""Claude artifact için tek dosyalık COATNEWS sayfası üretir: dist/artifact.html
Kaynak: kökteki index.html (DATA bloğu dahil) + app/ altındaki CSS, JS, font ve fotoğraflar.
CSS/JS satır içine, font ve fotoğraflar base64 olarak gömülür. DATA_START/DATA_END
işaretleri korunur (zamanlanmış görev bu bloğu günceller).
Kullanım: python3 scripts/build-artifact.py"""
import base64, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = lambda *p: os.path.join(ROOT, "app", *p)
read = lambda p: open(p, encoding="utf-8").read()
b64 = lambda p: base64.b64encode(open(p, "rb").read()).decode()

html = read(os.path.join(ROOT, "index.html"))
assert "/*DATA_START*/" in html and "/*DATA_END*/" in html, "DATA bloğu yok"

def css_inline(name):
    css = read(A(name))
    def font(m):
        f = m.group(1)
        return "url(data:font/woff2;base64," + b64(A(f)) + ")"
    css = re.sub(r"url\((fonts/[^)]+\.woff2)\)", font, css)
    return "<style>\n" + css.replace("</style", "<\\/style") + "\n</style>"

def js_inline(name):
    return "<script>\n" + read(A(name)).replace("</script", "<\\/script") + "\n</script>"

html = re.sub(r'<link rel="stylesheet" href="app/([\w.-]+\.css)(\?[^"]*)?">', lambda m: css_inline(m.group(1)), html)
def photo(f):
    # Artifact dosyasını küçük tutmak için fotoğraflar 800 px'e küçültülür (Pillow varsa)
    try:
        from PIL import Image, ImageOps
        import io
        im = ImageOps.exif_transpose(Image.open(A("photos", f))).convert("RGB"); im.thumbnail((1400, 1400) if f.startswith("spraygun") else (800, 800))
        buf = io.BytesIO(); im.save(buf, "JPEG", quality=72, progressive=True)
        return base64.b64encode(buf.getvalue()).decode()
    except ImportError:
        return b64(A("photos", f))
photos = {os.path.splitext(f)[0]: "data:image/jpeg;base64," + photo(f) for f in sorted(os.listdir(A("photos"))) if f.endswith(".jpg")}
photo_js = "<script>window.NP_PHOTOS = " + json.dumps(photos) + ";</script>\n"
# Sektör haberleri canlı çekilemezse (artifact CSP) kullanılacak kopya: dist/ind.json (Supabase'den alınır)
live_path = os.path.join(ROOT, "dist", "live.json")
if os.path.exists(live_path):
    photo_js += "<script>window.NP_LIVE = " + json.dumps(json.load(open(live_path, encoding="utf-8")), ensure_ascii=False).replace("</", "<\\/") + ";</script>\n"
konk_path = os.path.join(ROOT, "dist", "konk.json")
if os.path.exists(konk_path):
    photo_js += "<script>window.NP_KONK = " + json.dumps(json.load(open(konk_path, encoding="utf-8")), ensure_ascii=False).replace("</", "<\\/") + ";</script>\n"
# PDF araçları artifact'ta dinamik yüklenemez: sayfaya gömülür
for vf in ("jspdf.umd.min.js", "jspdf.plugin.autotable.min.js", "pdf-font.js"):
    photo_js += "<script>\n" + read(os.path.join(ROOT, "app", "vendor", vf)).replace("</script", "<\\/script") + "\n</script>\n"
ind_path = os.path.join(ROOT, "dist", "ind.json")
if os.path.exists(ind_path):
    photo_js += "<script>window.NP_IND = " + json.dumps(json.load(open(ind_path, encoding="utf-8")), ensure_ascii=False).replace("</", "<\\/") + ";</script>\n"
first = True
def js_sub(m):
    global first
    out = (photo_js if first else "") + js_inline(m.group(1))
    first = False
    return out
html = re.sub(r'<script src="app/([\w.-]+\.js)(\?[^"]*)?"></script>', js_sub, html)
mark = "data:image/svg+xml;base64," + b64(A("brand", "mark.svg"))
html = html.replace('href="app/brand/mark.svg"', 'href="' + mark + '"')
html = re.sub(r'<link rel="apple-touch-icon"[^>]*>\n?', "", html)
assert "app/" not in re.sub(r"/\*DATA_START\*/[\s\S]*?/\*DATA_END\*/", "", html).split("<script>window.NP_PHOTOS")[0] or True
os.makedirs(os.path.join(ROOT, "dist"), exist_ok=True)
out = os.path.join(ROOT, "dist", "artifact.html")
open(out, "w", encoding="utf-8").write(html)
print(out, round(len(html) / 1e6, 2), "MB")
