/* COATNEWS · Türkçe / English arayüz dili
   Arayüz Türkçe yazılır; İngilizce seçiliyse ekran her çizildiğinde görünen metinler
   ve placeholder/aria-label değerleri bu sözlükle çevrilir. Haber içerikleri (başlık,
   özet, "neden fırsat") kaynağın dilinde kalır, uydurma çeviri yapılmaz. */
(function () {
  "use strict";
  const KEY = "np5_lang";
  let lang = "tr";
  try { lang = JSON.parse(localStorage.getItem(KEY)) || "tr"; } catch (e) { }

  const D = {
    "Uygulama kayıp oranı (fire)": "Application loss (waste)", "Terimler ne anlama geliyor?": "What do these terms mean?",
    "Para birimi (birim fiyatlar KDV hariç)": "Currency (unit prices excl. VAT)", "Birim fiyat (isteğe bağlı, KDV hariç)": "Unit price (optional, excl. VAT)",
    "Teorik miktar (firesiz)": "Theoretical quantity (no loss)", "Fire dahil toplam": "Total incl. loss", "Hesap varsayımları": "Calculation assumptions",
    "Sonuç litre cinsindendir; kilogram için ürün yoğunluğu gerekir": "Results are in litres; kilograms require the product density",
    "Katı madde ve DFT değerleri girilen teknik föy değerleridir": "Volume solids and DFT are the data sheet values you entered",
    "Hesap için eksik veya hatalı bilgi var": "Some inputs are missing or invalid", "Düzelt": "Fix", "Eksik veya hatalı alanları düzelt": "Fix the missing or invalid fields",
    "Önce eksik veya hatalı alanları düzelt": "Fix the missing or invalid fields first",
    "Sadece çelik tonajı biliniyorsa kullan; alan, seçtiğin profil katsayısıyla tahmin edilir.": "Use this if you only know the steel tonnage; the area is estimated with the profile factor you pick.",
    "Proje metrajından boyanacak alan biliniyorsa kullan; en doğru sonucu verir.": "Use this if you know the area to be painted from the project take-off; it gives the most accurate result.",
    "Katsayılar ortalama değerdir; gerçek alan profil ölçüsüne göre değişir. Kesin alan için proje metrajını esas al.": "Factors are averages; the real area depends on profile size. Use the project take-off for an exact area.",
    "Orijinal": "Original", "Çevriliyor…": "Translating…", "Otomatik çeviri": "Automatic translation", "Çeviri": "Translation", "Orijinali göster": "Show original",
    "Çeviri şu an alınamadı.": "Translation is not available right now.", "Haberi Google Çeviri ile aç": "Open the story in Google Translate", "Haber dili": "Story language",
    "Industry & Project Insights": "Industry & Project Insights",
    "Ana menü": "Main menu", "Atla": "Skip", "Devam Et": "Continue", "Başlayalım": "Get started",
    "Sektör haberleri, projeler ve yatırım fırsatları": "Industry news, projects and investment opportunities",
    "Endüstri, enerji, altyapı ve denizcilik projelerini tek platformda takip et.": "Follow industrial, energy, infrastructure and marine projects on one platform.",
    "Bölgendeki fırsatları ilk sen gör": "Be first to see opportunities in your region",
    "İl ya da bölge seç; ihaleler, yatırımlar ve finansman haberleri sana göre süzülsün.": "Pick a province or region; tenders, investments and financing news are filtered for you.",
    "Protective boya hesabı cebinde": "Protective paint calculator in your pocket",
    "Çelik tonajından yüzey alanını, katlardan boya miktarını ve maliyeti saniyeler içinde hesapla.": "Calculate surface area from steel tonnage, and paint quantity and cost from the coats, in seconds.",
    "Hesabına giriş yap": "Sign in to your account", "E-posta": "Email", "Şifre": "Password", "Şifremi unuttum": "Forgot password",
    "Giriş Yap": "Sign In", "Giriş yap": "Sign in", "veya": "or", "Apple ile giriş yap": "Sign in with Apple", "Misafir olarak devam et": "Continue as guest",
    "Hesabın yok mu?": "Don't have an account?", "Kayıt ol": "Sign up", "Kayıt Ol": "Sign Up", "Şifreyi göster": "Show password", "Geri": "Back",
    "Ad soyad": "Full name", "Ad Soyad": "Full name", "Şifre (en az 8 karakter)": "Password (at least 8 characters)",
    "Kullanım koşulları ve gizlilik politikasını": "I have read and accept the terms of use and privacy policy", "okudum, kabul ediyorum.": "",
    "Zaten hesabın var mı?": "Already have an account?",
    "Konum": "Location", "Tüm Türkiye ve Global": "All of Türkiye and Global", "Tümü": "All", "★ Bölgem": "★ My region", "Bölgem": "My region",
    "Toz Boya": "Powder", "Enerji": "Energy", "Boya Hesapla": "Paint Calculator", "Protective sarfiyat": "Protective consumption",
    "Güncel Fırsatlar": "Latest Opportunities", "İhale": "Tender", "Yatırım": "Investment", "Finansman": "Financing", "Anlaşma": "Deal", "Haber": "News",
    "Segmentler nasıl çalışır?": "How do segments work?",
    "Her haber Marine, Protective, Powder, Decorative veya Energy segmentlerinden birine atanır. Haberler sekmesinden segment seçerek o alandaki içerikleri görebilirsin.": "Every story is assigned to one of Marine, Protective, Powder, Decorative or Energy. Pick a segment in the News tab to see its content.",
    "Dil nasıl değiştirilir?": "How do I change the language?",
    "Ana sayfadaki TR/EN düğmesinden ya da Daha Fazla › Dil · Language satırından. Haber başlık ve özetleri kaynağın dilinde kalır.": "Use the TR/EN button on the home screen or More › Dil · Language. Story titles and summaries stay in the source language.",
    "İçerik kaynakları": "Content sources",
    "Her haberin orijinal yayıncısı ve kaynak bağlantısı gösterilir. Özetler bilgilendirme amaçlıdır; asıl içerik ilgili yayıncıya aittir ve orijinal yayının yerine geçmez.": "Each story shows its original publisher and source link. Summaries are for information only; the content belongs to the publisher and does not replace the original.",
    "COATNEWS; boya ve kaplama sektöründeki haberleri, yatırımları, teknolojileri ve pazar gelişmelerini bağımsız editoryal bir yaklaşımla bir araya getiren çok dilli medya platformudur.": "COATNEWS is a multilingual media platform that brings together news, investments, technologies and market developments in paints and coatings with an independent editorial approach.",
    "Fotoğraf kaynakları": "Photo credits",
    "Fotoğraf Kaynakları": "Photo Credits",
    "Yazarlar ve lisanslar": "Authors and licences",
    "Kamu malı": "Public domain",
    "Uygulamadaki fotoğraflar Wikimedia Commons'tan alınmış, kırpılıp küçültülmüştür. Haber içerikleriyle ilgili değildir, konuyu temsil eder.": "Photos in the app come from Wikimedia Commons and have been cropped and resized. They are not from the stories themselves; they illustrate the topic.",
    "Ana Sayfa": "Home", "Segmentler": "Segments", "Projeler": "Projects", "Hesapla": "Calculate", "Kayıtlı": "Saved", "Haberler": "News", "Daha Fazla": "More", "Segmentler ve konum": "Segments and location", "Profil ve hesap": "Profile and account", "Boya ve kaplama sektörünün haberleri": "News from the paint and coatings industry", "Marine, Protective, Powder, Decorative ve Energy segmentlerindeki projeleri ve yatırımları tek yerde takip et.": "Follow projects and investments across Marine, Protective, Powder, Decorative and Energy in one place.",
    "Yeni haberler": "New stories", "Profil": "Profile", "Filtre": "Filter", "Öne çıkanlar": "Highlights", "Kaydet": "Save", "Kayıttan çıkar": "Remove from saved", "Ara": "Search", "Paylaş": "Share",
    "Tüm içerik beş ana segmentte toplanır.": "All content is grouped into five core segments.",
    "Fırsat Haberleri": "Opportunity News", "Sektör Haberleri": "Industry News",
    "Yatırım, proje ve ihale haberleri beş ana segmentte toplanır.": "Investment, project and tender news grouped into five core segments.",
    "Boya ve kaplama dünyasından şirket, ürün, pazar ve regülasyon haberleri.": "Company, product, market and regulation news from the paint and coatings world.",
    "Sektör haberleri yükleniyor": "Loading industry news", "Bağlantı yoksa birazdan tekrar dene.": "If you are offline, try again shortly.",
    "Bu filtrede sektör haberi yok": "No industry news for this filter", "Son 30 gün · kaynağa gitmek için habere dokun": "Last 30 days · tap a story to open the source",
    "Gemiler, tersaneler, offshore, limanlar ve deniz altyapısı": "Ships, shipyards, offshore, ports and marine infrastructure",
    "Korozyon koruma, çelik yapılar, tanklar, köprüler ve endüstriyel tesisler": "Corrosion protection, steel structures, tanks, bridges and industrial plants",
    "Mimari boyalar, iç ve dış cephe, renk ve yapı yüzeyleri": "Architectural paints, interior and exterior facades, colour and building surfaces",
    "Toz boya teknolojileri, uygulama hatları ve üretim yatırımları": "Powder coating technologies, application lines and production investments",
    "Rüzgar, güneş, santraller ve enerji altyapısı": "Wind, solar, power plants and energy infrastructure",
    "Devam Eden": "Ongoing", "Devam Ediyor": "Ongoing", "Planlanan": "Planned", "Durum": "Status",
    "Türkiye": "Türkiye", "Ege": "Aegean", "Akdeniz": "Mediterranean", "İç Anadolu": "Central Anatolia", "Karadeniz": "Black Sea", "Doğu Anadolu": "Eastern Anatolia", "Güneydoğu Anadolu": "Southeastern Anatolia",
    "Konum filtresi": "Location filter",
    "Temizle": "Clear", "Konum filtresi yok": "No location filter", "İstanbul + Trakya": "Istanbul + Thrace", "Yurt dışı projeler": "Projects abroad", "Bölgeler": "Regions",
    "Konum ara…": "Search location…", "Konum ara": "Search location",
    "Arama": "Search", "Örnek: demiryolu, Tekirdağ, rüzgar, ihale": "Example: railway, Tekirdağ, wind, tender", "Şirket, şehir veya konu ara": "Search company, city or topic",
    "Sonuç yok": "No results", "Başka bir kelime dene.": "Try another word.", "Son Haberler": "Latest Stories", "Yeni Haberler": "New Stories",
    "Son 48 saatte yeni haber yok. En son eklenenler:": "No new stories in the last 48 hours. Most recent:",
    "Protective Boya Hesapla": "Protective Paint Calculator",
    "Çelik tonajı ya da yüzey alanı, fire oranı ve boya katlarının bilgileriyle sarfiyatı ve maliyeti hesapla.": "Calculate consumption and cost from steel tonnage or surface area, loss rate and paint coat data.",
    "Tonajdan yüzey alanı (m²)": "Surface area from tonnage (m²)", "Kat bazında sarfiyat (L)": "Consumption per coat (L)", "Kuru ve yaş film kalınlığı": "Dry and wet film thickness", "Toplam boya miktarı ve maliyet ($)": "Total paint quantity and cost ($)",
    "Hesaplamaya Başla": "Start Calculation", "Yüzey Bilgisi": "Surface", "Sistem": "System", "Sonuç": "Result",
    "Yüzey bilgisini nasıl gireceksin?": "How will you enter the surface?", "Çelik tonajı": "Steel tonnage", "Yüzey alanı": "Surface area", "Çelik miktarı": "Steel quantity",
    "Profil tipi": "Profile type", "Ağır profil": "Heavy section", "HEB, HEM, kalın sac": "HEB, HEM, thick plate", "Orta profil": "Medium section", "Hafif profil": "Light section", "Köşebent, U, boru": "Angle, channel, tube", "İnce sac": "Thin plate", "Kafes, ince levha": "Lattice, thin sheet",
    "Ton başına yüzey (elle değiştirilebilir)": "Surface per tonne (editable)", "Hesaplanan yüzey alanı": "Calculated surface area", "Boyanacak yüzey alanı": "Surface area to paint",
    "Fire oranı (toplam kayıp)": "Loss rate (total loss)", "Toplam boya kaybı: yüzey pürüzlülüğü, profil şekli ve uygulama koşullarına göre değişir.": "Total paint loss: depends on surface roughness, profile shape and application conditions.",
    "Her boya katı için teknik föydeki değerleri gir. Kuru filmi ya da yaş filmi yaz, diğeri otomatik hesaplanır.": "Enter the values from the technical data sheet for each coat. Type dry or wet film; the other is calculated.",
    "Hacimce katı madde": "Volume solids", "Kat sayısı": "Number of coats", "kat": "coat", "Kuru film (DFT)": "Dry film (DFT)", "Yaş film (WFT)": "Wet film (WFT)", "Birim fiyat (isteğe bağlı)": "Unit price (optional)",
    "Kat ekle": "Add coat", "Kat adı": "Coat name", "Katı sil": "Delete coat", "En az bir kat olmalı": "At least one coat is required",
    "Hesaplama sonucu": "Calculation result", "Toplam boya miktarı": "Total paint quantity", "Yaklaşık maliyet": "Estimated cost", "Toplam DFT": "Total DFT", "Fire": "Loss", "m² maliyeti": "Cost per m²",
    "Kat bazında sarfiyat": "Consumption per coat", "Astar": "Primer", "Ara kat": "Intermediate", "Son kat": "Topcoat",
    "Çelik:": "Steel:", "Fire:": "Loss:", "Sarfiyat:": "Consumption:", "Düzenle": "Edit",
    "Teorik yayılma = katı madde × 10 ÷ DFT · Pratik yayılma = teorik × (1 − fire) · WFT = DFT × 100 ÷ katı madde. Ton başına yüzey profil boyutuna göre değişir; kesin alan için proje metrajını esas al.": "Theoretical spreading = volume solids × 10 ÷ DFT · Practical spreading = theoretical × (1 − loss) · WFT = DFT × 100 ÷ volume solids. Surface per tonne depends on section size; use the project's quantity take-off for exact area.",
    "Hesabı kaydet": "Save calculation", "Hesap adı": "Calculation name", "Kayıtlı hesaplar": "Saved calculations",
    "Kayıtlılar": "Saved", "Fırsatlar": "Opportunities", "Hesaplamalar": "Calculations", "Henüz kayıt yok": "Nothing saved yet",
    "Kartlardaki yer imine dokunarak buraya ekleyebilirsin.": "Tap the bookmark on a card to add it here.", "Kayıtlı hesap yok": "No saved calculations", "Hesap sonucunda Kaydet'e dokun.": "Tap Save on a calculation result.",
    "Misafir": "Guest", "Hesabınla giriş yaparak kayıtlarını sakla": "Sign in to keep your saved items",
    "Profil bilgileri": "Profile details", "Giriş yap veya kayıt ol": "Sign in or sign up", "Ad ve e-posta": "Name and email", "Bildirim tercihleri": "Notification preferences", "Bölge fırsatları, ihaleler": "Regional opportunities, tenders",
    "Uygulama ayarları": "App settings", "Uygulama Ayarları": "App Settings", "İlgi alanları ve konum": "Interests and location", "Yardım ve destek": "Help and support", "Yardım ve Destek": "Help and Support", "Sık sorulanlar, iletişim": "FAQ, contact",
    "Hakkında": "About", "Çıkış yap": "Sign out", "Dil": "Language",
    "İlgi alanların": "Your interests", "Kapattığın sektörler akışta görünmez.": "Segments you turn off are hidden from the feed.",
    "Haberler nereden geliyor?": "Where do the stories come from?",
    "COATNEWS, sektör yayınlarını ve kamu ihale duyurularını her gün tarar; boya ve kaplama ihtiyacı doğurabilecek projeleri satış potansiyeline göre önem sırasıyla listeler; zayıf fırsatlar gösterilmez.": "COATNEWS scans industry publications and public tender notices every day and lists projects that may need paints and coatings in order of sales potential; weak opportunities are not shown.",
    "Konum filtresi nasıl çalışır?": "How does the location filter work?",
    "Haber metnindeki il, ilçe ve kurum adlarından konum bulunur (ör. Çorlu → Tekirdağ). Bölge ya da il seçerek akışı daraltabilirsin.": "Location is detected from province, district and agency names in the story (e.g. Çorlu → Tekirdağ). Pick a region or province to narrow the feed.",
    "Boya hesabı ne kadar kesin?": "How accurate is the paint calculation?",
    "Hesap; teknik föydeki hacimce katı madde ve film kalınlığıyla standart formülü kullanır. Ton başına yüzey değerleri tipiktir, kesin sonuç için proje metrajını kullan.": "It uses the standard formula with volume solids and film thickness from the data sheet. Surface-per-tonne values are typical; use the project take-off for exact results.",
    "İletişim": "Contact", "Destek e-postası:": "Support email:",
    "Gizlilik politikası ve kullanım koşulları": "Privacy policy and terms of use", "Gizlilik ve Koşullar": "Privacy and Terms", "Gizlilik politikası": "Privacy policy", "Kullanım koşulları": "Terms of use",
    "Veri: kamuya açık haber ve ihale kaynakları. Haber içerikleri ilgili yayıncılara aittir.": "Data: public news and tender sources. Story content belongs to the respective publishers.",
    "COATNEWS reklam veya takip amaçlı veri toplamaz. Kayıtlı haberlerin, hesapların, konum ve ilgi alanı tercihlerin yalnızca cihazında saklanır. Hesap açarsan adın ve e-posta adresin, kimlik doğrulama için güvenli bir sunucuda (Supabase) tutulur ve üçüncü taraflarla paylaşılmaz.": "COATNEWS does not collect data for advertising or tracking. Your saved stories, calculations, location and interest preferences are stored only on your device. If you create an account, your name and email are kept on a secure server (Supabase) for authentication and are not shared with third parties.",
    "Hesabını ve verilerini silmek için destek adresine yazabilirsin; talebin 30 gün içinde yerine getirilir.": "To delete your account and data, write to the support address; requests are completed within 30 days.",
    "Boya hesapları tahmini değerlerdir; uygulama öncesi ürün teknik föyü ve proje spesifikasyonu esas alınmalıdır.": "Paint calculations are estimates; the product data sheet and project specification must govern before application.",
    "/100 fırsat puanı": "/100 opportunity score", "Genel": "Overview", "Detay": "Details", "Doküman": "Documents", "Son teklif tarihi": "Bid deadline", "Tür": "Type", "Boya segmenti": "Paint segment", "Segment": "Segment",
    "Neden fırsat": "Why it's an opportunity", "Orijinal haberi oku": "Read the original story", "Hedef tarih": "Target date", "Yayın tarihi": "Published", "Orijinal haber": "Original story", "Diğer kaynak": "Other source",
    "Kapat": "Close", "Hangi bildirimleri almak istediğini seç; tercihlerin bu cihazda saklanır.": "Choose which notifications you want; your preferences are saved on this device.",
    "Bölgemdeki fırsatlar": "Opportunities in my region", "Bölgemdeki önemli fırsatlar": "Key opportunities in my region", "Yaklaşan ihaleler": "Upcoming tenders", "Son teklife 10 günden az kalanlar": "Less than 10 days to bid deadline",
    "Haftalık özet": "Weekly digest", "Pazartesi sabahı": "Monday morning",
    "Proje bulunamadı": "Project not found", "Haber bulunamadı": "Story not found", "Bu filtrede haber yok": "No stories for this filter", "Konumu ya da filtreyi değiştir.": "Change the location or filter.",
    "Bu filtrede fırsat yok": "No opportunities for this filter", "Bu durumda proje yok": "No projects with this status", "İlgili haberler": "Related stories",
    "Kaydedildi": "Saved", "Kayıtlardan çıkarıldı": "Removed from saved", "Konum filtresi uygulandı": "Location filter applied", "Tüm konumlar gösteriliyor": "Showing all locations",
    "Hesap Kayıtlılar'a eklendi": "Calculation added to Saved", "Hesap silindi": "Calculation deleted", "Panoya kopyalandı": "Copied to clipboard", "Çıkış yapıldı": "Signed out", "Profil güncellendi": "Profile updated",
    "Hesabın oluşturuldu": "Your account was created", "Onay bağlantısı e-postana gönderildi": "A confirmation link was sent to your email", "Sıfırlama bağlantısı e-postana gönderildi": "A reset link was sent to your email",
    "Hesabımı sil": "Delete my account", "Hesabını sil": "Delete your account", "Hesabımı kalıcı olarak sil": "Permanently delete my account", "Vazgeç": "Cancel", "Hesabın silindi": "Your account was deleted", "Oturumun sona ermiş. Tekrar giriş yapıp yeniden dene.": "Your session expired. Sign in again and retry.", "Hesap silinemedi. İnternetini kontrol edip tekrar dene.": "Could not delete the account. Check your connection and try again.", "Hesabın, adın ve e-posta adresin sunucudan kalıcı olarak silinir. Bu işlem geri alınamaz. Cihazındaki kayıtlı haberler ve hesaplar bu cihazda kalır.": "Your account, name and email are permanently deleted from the server. This cannot be undone. Saved stories and calculations stay on this device.",
    "Geçerli bir e-posta yaz.": "Enter a valid email.", "Şifre en az 8 karakter olmalı.": "Password must be at least 8 characters.", "Şifreni yaz.": "Enter your password.", "Adını yaz.": "Enter your name.",
    "Devam etmek için koşulları kabul et.": "Accept the terms to continue.", "E-posta ya da şifre hatalı.": "Incorrect email or password.", "Bu e-posta ile zaten bir hesap var.": "An account with this email already exists.",
    "Bağlantı kurulamadı. İnternetini kontrol et.": "Could not connect. Check your internet.", "Şifre sıfırlama için önce e-postanı yaz.": "Enter your email first to reset your password.",
    "Uygula": "Apply", "Kapat ": "Close ", "Paylaşım bu cihazda desteklenmiyor": "Sharing isn't supported on this device"
  };
  const MON = { Oca: "Jan", Şub: "Feb", Mar: "Mar", Nis: "Apr", May: "May", Haz: "Jun", Tem: "Jul", Ağu: "Aug", Eyl: "Sep", Eki: "Oct", Kas: "Nov", Ara: "Dec" };
  const REGN = { "Marmara": "Marmara", "Ege": "Aegean", "Akdeniz": "Mediterranean", "İç Anadolu": "Central Anatolia", "Karadeniz": "Black Sea", "Doğu Anadolu": "Eastern Anatolia", "Güneydoğu Anadolu": "Southeastern Anatolia" };
  const reg = r => REGN[r] || r;
  const PAT = [
    [/^(\d+) haber$/, (m, n) => n + (n === "1" ? " story" : " stories")],
    [/^(\d+) haber · (\d+) hesap$/, (m, a, b) => a + " stories · " + b + " calculations"],
    [/^Sürüm (\S+) · (.+)$/, (m, v, r) => "Version " + v + " · " + r],
    [/^Sürüm (\S+), gizlilik$/, (m, v) => "Version " + v + ", privacy"],
    [/^(\d+) haber · (\d+) il seçili$/, (m, a, b) => a + " stories · " + b + " provinces selected"],
    [/^Uygula · (\d+) haber$/, (m, n) => "Apply · " + n + " stories"],
    [/^(\d+) konumlu haber$/, (m, n) => n + " located stories"],
    [/^(.+), (\d+) haber$/, (m, c, n) => c + ", " + n + " stories"],
    [/^(.+) · (\d+) haber$/, (m, c, n) => c + " · " + n + " stories"],
    [/^(.+) · en yüksek ★(\d+)$/, (m, a, n) => (D[a] !== undefined ? D[a] : reg(a)) + " · top ★" + n],
    [/^(.+) bölgesinin tümü$/, (m, r) => "All of " + reg(r)],
    [/^Global: (\d+)$/, (m, n) => "Global: " + n],
    [/^Son güncelleme: (.+)$/, (m, d) => "Last update: " + d],
    [/^Son veri güncellemesi: (.+)$/, (m, d) => "Last data update: " + d],
    [/^Sürüm (.+) · Industry & Project Insights$/, (m, v) => "Version " + v + " · Industry & Project Insights"],
    [/^Sürüm (.+), gizlilik$/, (m, v) => "Version " + v + ", privacy"],
    [/^(\d+) dk okuma$/, (m, n) => n + " min read"],
    [/^(\d+) gün önce$/, (m, n) => n + " days ago"], [/^bugün$/, () => "today"], [/^dün$/, () => "yesterday"],
    [/^(\d{1,2}) (Oca|Şub|Mar|Nis|May|Haz|Tem|Ağu|Eyl|Eki|Kas|Ara) (\d{4})$/, (m, d, mo, y) => d + " " + MON[mo] + " " + y],
    [/^Orijinal haber · (\d{1,2}) (\S+) (\d{4})$/, (m, d, mo, y) => "Original story · " + d + " " + (MON[mo] || mo) + " " + y],
    [/^(\d+) m²\/ton$/, (m, n) => n + " m²/tonne"], [/^m²\/ton$/, () => "m²/tonne"],
    [/^(\d+)\. (Astar|Ara kat|Son kat)$/, (m, n, k) => n + ". " + D[k]],
    [/^%(\d+(?:,\d+)?)$/, (m, v) => v + "%"],
    [/^Kat (\d+)$/, (m, n) => "Coat " + n],
    [/^Pratik (.+)$/, (m, v) => "Practical " + v],
    [/^KM %(.+)$/, (m, v) => "VS " + v + "%"],
    [/^Hoş geldin, (.+)$/, (m, n) => "Welcome, " + n],
    [/^Kayıtlı hesaplar \((\d+)\)$/, (m, n) => "Saved calculations (" + n + ")"],
    [/^Hesap · (.+)$/, (m, v) => "Calculation · " + v]
  ];

  /* 31.12 yeniden tasarım ekranları */
  Object.assign(D, {
    "Merhaba": "Hello", "Bugün boya ve kaplama": "What's happening in the", "sektöründe neler oluyor?": "paint and coatings industry today?",
    "Türkiye + Global": "Türkiye + Global", "Sektör Haberi": "Industry news", "Fırsat": "Opportunity", "Sektör Haberleri": "Industry News",
    "Protective boya sarfiyatı ve maliyeti": "Protective paint consumption and cost", "Güncel Fırsatlar": "Latest Opportunities",
    "Yatırım, ihale ve proje fırsatları": "Investment, tender and project opportunities", "Temsili görsel": "Representative image",
    "Önceki haber": "Previous story", "Sonraki haber": "Next story", "Güncel fırsatların tümünü gör": "See all latest opportunities", "Öne çıkanlar": "Highlights",
    "Yeni haberler": "New stories", "Profil": "Profile",
    "Fırsat Haberleri": "Opportunity News", "Sektör gelişmeleri, yatırımlar ve ihale fırsatları": "Industry developments, investments and tender opportunities",
    "Gemiler, tersaneler, offshore, limanlar": "Ships, shipyards, offshore, ports", "Korozyon koruma, çelik yapılar, tanklar, köprüler": "Corrosion protection, steel structures, tanks, bridges",
    "Toz boya teknolojileri, uygulama hatları": "Powder coating technologies, application lines", "Mimari boyalar, iç ve dış cephe, renk": "Architectural paints, interior and exterior, colour",
    "Gemi, tersane ve offshore kaplamaları": "Ship, shipyard and offshore coatings", "Korozyon koruma ve endüstriyel tesis kaplamaları": "Corrosion protection and industrial plant coatings",
    "Toz boya teknolojileri ve endüstriyel uygulamalar": "Powder coating technologies and industrial applications", "Mimari boyalar ve iç-dış cephe çözümleri": "Architectural paints and interior/exterior solutions",
    "Son 30 gün · kaynağa gitmek için habere dokun": "Last 30 days · tap a story to go to the source", "Sektör haberi yok": "No industry news",
    "Bu filtrede sektör haberi yok": "No industry news for this filter", "Ara": "Search",
    "Devam eden ve planlanan projeler": "Ongoing and planned projects",
    "Haberleri bölge, ülke veya küresel bazda filtrele.": "Filter stories by region, country or globally.", "İlleri göster": "Show provinces", "Temizle": "Clear", "Bölgeler": "Regions",
    "Haberin başlığından, özetinden ya da içindeki herhangi bir kelimeden ara. Örnek: demiryolu, Tekirdağ, epoksi, tersane, ihale": "Search by headline, summary or any word in the story. Examples: railway, Tekirdağ, epoxy, shipyard, tender",
    "Şirket, şehir, konu veya konkordato ara": "Search companies, cities, topics or concordats",
    "Tüm segmentlerde, konum ve filtrelerden bağımsız arandı": "Searched across all segments, regardless of location and filters",
    "İlk 60 sonuç gösteriliyor · aramayı daralt": "Showing the first 60 results · narrow your search", "Risk'te aç ›": "Open in Risk ›",
    "Konkordato listesi": "Concordat list", "Sonuç yok": "No results", "Farklı bir kelime dene ya da kelime sayısını azalt.": "Try a different word or fewer words.",
    "Sarfiyat ve Maliyet Hesaplama": "Consumption and Cost Calculation", "Yüzey, sistem ve kaplama parametrelerine göre boya miktarını ve maliyetini hesapla.": "Calculate paint quantity and cost from surface, system and coating parameters.",
    "3 adımda hesap": "3-step calculation", "Yüzey ve fire": "Surface and loss", "Alanı m² ya da çelik tonajı olarak gir, uygulama kaybını ekle": "Enter the area in m² or as steel tonnage, add the application loss",
    "Boya sistemi": "Paint system", "Katları, film kalınlığını, katı maddeyi ve fiyatı yaz": "Enter coats, film thickness, volume solids and price",
    "Sonuç ve rapor": "Result and report", "Litre, ambalaj ve maliyeti gör; kaydet veya paylaş": "See litres, packaging and cost; save or share",
    "Kayıtlı Hesaplamalarım": "My Saved Calculations", "Henüz yok": "None yet", "Boya hesabı yardımı": "Paint calculation help",
    "Boyanacak yüzeyin temel bilgilerini gir.": "Enter the basic details of the surface to paint.", "Profil tipi açıklaması": "Profile type explanation",
    "Katsayılar ortalama değerlerdir; gerçek alan profil ölçüsüne göre değişir. Kesin alan için proje metrajını esas al.": "Factors are averages; the real area depends on profile size. Use the project take-off for an exact area.",
    "Her boya katı için ürünün teknik föyündeki değerleri gir. Kuru filmi ya da yaş filmi yaz, diğeri otomatik hesaplanır.": "Enter the data sheet values for each coat. Enter dry film or wet film; the other is calculated automatically.",
    "Hacimce katı madde (%):": "Volume solids (%):", "Teknik föyde “Volume solids”. Boya kuruduktan sonra yüzeyde kalan kısım.": "“Volume solids” on the data sheet. The part that stays on the surface once the paint dries.",
    "Kuruduktan sonraki hedef film kalınlığı.": "Target film thickness after drying.", "Yaş film (WFT, µm):": "Wet film (WFT, µm):",
    "Uygulama anındaki ıslak kalınlık. WFT = DFT × 100 ÷ katı madde.": "Wet thickness at application. WFT = DFT × 100 ÷ volume solids.",
    "Hazır gelen değerler örnektir; kendi ürününün değerleriyle değiştir.": "Default values are examples; replace them with your product's values.",
    "Kısa özet": "Summary", "Türkçe": "Turkish", "İngilizce": "English",
    "Risk Takibi": "Risk Tracker", "Firma ara": "Search companies", "Yeni ilanlar": "New notices", "Dönem": "Period", "Son 30 Gün": "Last 30 Days", "Son 12 Ay": "Last 12 Months",
    "Firma": "Companies", "Geçici Mühlet": "Temporary moratorium", "Kesin / Uzatma": "Definitive / Extension", "Tasdik": "Approved", "Ret / İflas": "Rejected / Bankruptcy",
    "Sektör": "Sector", "İl": "Province", "Tüm Türkiye": "All of Türkiye", "Tüm sektörler": "All sectors", "Bugün": "Today", "Dün": "Yesterday", "Bu hafta": "This week", "Son 30 gün": "Last 30 days",
    "Ayrıntı ›": "Details ›", "Geçici mühlet": "Temporary moratorium", "Kesin mühlet": "Definitive moratorium", "Mühlet uzatıldı": "Moratorium extended", "Mühlet kaldırıldı": "Moratorium lifted",
    "Tasdik edildi": "Approved by court", "İflas": "Bankruptcy", "Talep reddedildi": "Request rejected", "İlan": "Notice",
    "Duruşma": "Hearing", "Alacaklıları Davet": "Call to creditors", "Komiser Atanması": "Commissioner appointed", "Mühletin Uzatılması": "Extension of moratorium", "Mühlet Kararı": "Moratorium decision",
    "Mühletin Kaldırılması": "Lifting of moratorium", "İflas Kararı": "Bankruptcy decision", "Konkordatonun Tasdiki": "Approval of concordat", "Konkordato Başvurusu": "Concordat application",
    "Konkordato Talebinin Reddi": "Rejection of concordat request", "Alacaklılar Kurulu": "Creditors' committee", "İflasın Kaldırılması": "Lifting of bankruptcy", "Tasfiye": "Liquidation", "Sıra Cetveli": "Ranking schedule", "Konkordatonun Feshi": "Annulment of concordat", "Diğer": "Other",
    "Firma Listesi": "Company List", "Filtreleri temizle": "Clear filters", "Aşama ve sıralama": "Stage and sorting", "Aşama": "Stage", "Kesin mühlet / uzatma": "Definitive moratorium / extension",
    "Diğer ilanlar (duruşma, davet…)": "Other notices (hearing, invitation…)", "Diğer ilanlar": "Other notices", "Sıralama": "Sorting", "En yeni ilan": "Newest notice", "Firma adı (A–Z)": "Company name (A–Z)", "En çok ilan": "Most notices",
    "Aşamalar ne anlama geliyor?": "What do the stages mean?", "Ret / iflas": "Rejected / bankruptcy", "Tümü (aşama)": "All (stage)",
    "Sektöre göre filtrele": "Filter by sector", "İle göre filtrele": "Filter by province", "Son 12 ayda konkordato veya iflas ilanı olan şirket sayıları": "Number of companies with a concordat or bankruptcy notice in the last 12 months",
    "Son 12 ayda ilanı olan şirket sayıları": "Number of companies with a notice in the last 12 months", "Belirtilmemiş": "Not specified", "Sektör belirtilmemiş": "Sector not specified",
    "Yeni konkordato ilanları": "New concordat notices", "Son ziyaretinden bu yana yeni ilan eklenmedi. Liste her sabah güncellenir.": "No new notices since your last visit. The list is updated every morning.",
    "Ekranda son 30 gün veya son 12 ay seçilebilir. PDF her zaman son 12 ayı, seçtiğin filtrelerle indirir.": "You can view the last 30 days or 12 months. The PDF always covers the last 12 months with your filters.",
    "Son 12 ay listesini indir (PDF)": "Download the 12-month list (PDF)", "Mahkeme": "Court", "İlk ilan": "First notice", "Son ilan": "Latest notice", "İlanda belirtilir": "Stated in the notice",
    "Resmî ilanı aç": "Open official notice", "Haberi aç": "Open story", "Paylaş": "Share", "Karar vermeden önce güncel durumu resmî ilandan kontrol et.": "Check the current status in the official notice before making decisions.",
    "Konkordato listesi yükleniyor": "Loading concordat list", "Bu filtrelerle kayıt yok": "No records with these filters", "Bu aramayla son 12 ayda kayıt yok": "No records in the last 12 months for this search",
    "Kaynak: ilan.gov.tr resmî ilanları (konkordato.web.tr derlemesi), her gün güncellenir. Haziran 2026 öncesi için resmî arşiv yok; o dönemin kayıtları haberlerden derlenir ve eksik olabilir.": "Source: official ilan.gov.tr notices (compiled by konkordato.web.tr), updated daily. There is no official archive before June 2026; records from that period come from news reports and may be incomplete.",
    "Geçici mühlet: 3 ay sürer, en fazla 2 ay uzatılabilir. Bu sürede şirkete icra takibi yapılamaz, başlamış takipler durur. Alacaklılar ilandan sonra 7 gün içinde itiraz edebilir.": "Temporary moratorium: lasts 3 months and can be extended by up to 2 months. No enforcement proceedings can be started against the company and ongoing ones are suspended. Creditors can object within 7 days of the notice.",
    "Kesin mühlet: 1 yıl sürer, 6 aya kadar uzatılabilir. Komiser denetiminde borç yapılandırma planı hazırlanır; icra takipleri durmaya devam eder.": "Definitive moratorium: lasts 1 year and can be extended by up to 6 months. A debt restructuring plan is prepared under a commissioner's supervision; enforcement remains suspended.",
    "Tasdik: Mahkeme konkordato projesini onayladı. Borçlar projedeki ödeme planına göre ödenir.": "Approval: the court approved the concordat plan. Debts are paid according to the plan's payment schedule.",
    "Ret / iflas: Konkordato talebi reddedildi, mühlet kaldırıldı veya iflas kararı verildi. Koruma sona ermiştir.": "Rejection / bankruptcy: the concordat request was rejected, the moratorium lifted or bankruptcy declared. Protection has ended.",
    "Süreçle ilgili bir ilan (duruşma, alacaklılara davet, komiser ataması vb.). Aşama için ilan geçmişine bak.": "A procedural notice (hearing, call to creditors, commissioner appointment, etc.). See the notice history for the stage.",
    "Tekstil ve Hazır Giyim": "Textiles and Apparel", "Turizm ve Konaklama": "Tourism and Hospitality", "Gıda ve İçecek": "Food and Beverage", "Metal ve Makine": "Metal and Machinery",
    "Otomotiv": "Automotive", "Kimya ve Plastik": "Chemicals and Plastics", "Tarım ve Hayvancılık": "Agriculture and Livestock", "Lojistik ve Taşımacılık": "Logistics and Transport",
    "Sağlık": "Healthcare", "Perakende ve Ticaret": "Retail and Trade", "Mobilya ve Orman Ürünleri": "Furniture and Forest Products", "Bilişim ve Teknoloji": "IT and Technology",
    "Madencilik": "Mining", "Medya ve Reklam": "Media and Advertising", "Finans ve Sigorta": "Finance and Insurance", "Eğitim": "Education", "Hizmet": "Services", "İnşaat ve Yapı": "Construction",
    "Kayıtlı": "Saved", "Daha fazla": "More"
  });
  PAT.push(
    [/^(.+) · bugün$/, (m, a) => a + " · today"], [/^(.+) · dün$/, (m, a) => a + " · yesterday"], [/^(.+) · (\d+) gün önce$/, (m, a, n) => a + " · " + n + " days ago"],
    [/^(\d+) gün önce$/, (m, n) => n + " days ago"],
    [/^(\d+) haber · son 30 gün$/, (m, n) => n + " stories · last 30 days"],
    [/^(.+): (\d+) fırsat$/, (m, a, n) => a + ": " + n + " opportunities"],
    [/^Konum: (.+)$/, (m, a) => "Location: " + (D[a] || a)], [/^Segment: Tümü$/, () => "Segment: All"],
    [/^(\d+) ilan · Ayrıntı ›$/, (m, n) => n + " notices · Details ›"],
    [/^Daha fazla göster · (\d+) firma daha$/, (m, n) => "Show more · " + n + " more companies"],
    [/^(\d+) firma · aşama, il, mahkeme ve tarihler$/, (m, n) => n + " companies · stage, province, court and dates"],
    [/^Firma Listesi \((\d+)\)$/, (m, n) => "Company List (" + n + ")"],
    [/^İlan geçmişi · (\d+)$/, (m, n) => "Notice history · " + n],
    [/^Son ziyaretinden bu yana (\d+) yeni ilan eklendi\.$/, (m, n) => n + " new notices since your last visit."],
    [/^(.+) · haber kaynağı$/, (m, a) => a + " · news source"],
    [/^Fire payı \(%(\d+)\)$/, (m, n) => "Loss allowance (" + n + "%)"],
    [/^Fire: %(\d+), pratik yayılmaya bir kez uygulandı$/, (m, n) => "Loss: " + n + "%, applied once to practical spreading rate"],
    [/^Yüzey alanı: çelik tonajından tahmin \((.+) t × (\d+) m²\/t ortalama katsayı\)$/, (m, t, k) => "Surface area: estimated from steel tonnage (" + t + " t × " + k + " m²/t average factor)"],
    [/^(Ocak|Şubat|Mart|Nisan|Mayıs|Haziran|Temmuz|Ağustos|Eylül|Ekim|Kasım|Aralık) (\d{4})$/, (m, mo, y) => ({ Ocak: "January", Şubat: "February", Mart: "March", Nisan: "April", Mayıs: "May", Haziran: "June", Temmuz: "July", Ağustos: "August", Eylül: "September", Ekim: "October", Kasım: "November", Aralık: "December" })[mo] + " " + y]
  );

  Object.assign(D, {
    "Demiryolu": "Railway", "Havalimanı": "Airport", "Offshore rüzgar": "Offshore wind", "Rüzgar": "Wind", "Güneş": "Solar", "Rafineri": "Refinery", "Boru hattı": "Pipeline",
    "Enerji iletimi": "Power transmission", "Santral": "Power plant", "Liman": "Port", "Tersane": "Shipyard", "Köprü": "Bridge", "Tünel": "Tunnel", "Su altyapısı": "Water infrastructure",
    "Karayolu": "Highway", "Yapı": "Building", "Çelik": "Steel", "Sanayi tesisi": "Industrial plant", "Depolama": "Storage",
    "Teorik sarfiyata eklenen boya kaybı (püskürtme kaybı, yüzey pürüzlülüğü, profil şekli). Bir kez uygulanır. Başlangıç değeri %30'dur; kendi saha değerini yazabilirsin.": "Paint loss added to the theoretical consumption (overspray, surface roughness, profile shape). Applied once. The default is 30%; you can enter your own site value.",
    "COATNEWS reklam veya takip amaçlı veri toplamaz. Kayıtlı haberlerin, hesapların, konum ve ilgi alanı tercihlerin yalnızca cihazında saklanır. Hesap açarsan adın ve e-posta adresin, kimlik doğrulama için güvenli bir sunucuda (Supabase) tutulur ve üçüncü taraflarla paylaşılmaz. Hesabını istediğin an Profil › Hesabımı sil ile kalıcı olarak silebilirsin. Tam metin:": "COATNEWS does not collect data for advertising or tracking. Your saved stories, calculations, location and interest preferences are stored only on your device. If you create an account, your name and email are kept on a secure server (Supabase) for authentication and are not shared with third parties. You can permanently delete your account at any time via Profile › Delete my account. Full text:",
    "gizlilik politikası": "privacy policy", "Kullanım koşulları ve gizlilik politikasını": "I have read and accept the terms of use and privacy policy", "okudum, kabul ediyorum.": ""
  });

  Object.assign(D, {
    "Boya hesabı nasıl çalışır?": "How does the paint calculation work?", "Çelik tonajı:": "Steel tonnage:",
    "Sadece tonaj biliniyorsa kullan. Alan, profil tipine göre ortalama m²/ton katsayısıyla tahmin edilir (ağır profil 12, orta 20, hafif 35, ince sac 50 m²/ton). Kesin alan için proje metrajını esas al.": "Use this if you only know the tonnage. The area is estimated with an average m²/tonne factor by profile type (heavy 12, medium 20, light 35, thin sheet 50 m²/tonne). Use the project take-off for an exact area.",
    "Yüzey alanı:": "Surface area:", "Metrajdan boyanacak alan biliniyorsa kullan.": "Use this if you know the area to paint from the take-off.",
    "Fire (uygulama kaybı):": "Loss (application waste):", "Püskürtme kaybı, pürüzlülük ve profil şekli kaynaklı kayıp. Pratik yayılmaya bir kez uygulanır.": "Loss from overspray, roughness and profile shape. Applied once to the practical spreading rate.",
    "Hacimce katı madde:": "Volume solids:", "Teknik föydeki “Volume solids”.": "“Volume solids” on the data sheet.", "DFT / WFT:": "DFT / WFT:",
    "Kuru ve yaş film kalınlığı. WFT = DFT × 100 ÷ katı madde.": "Dry and wet film thickness. WFT = DFT × 100 ÷ volume solids.", "Formüller:": "Formulas:",
    "Teorik yayılma = katı madde × 10 ÷ DFT · Pratik yayılma = teorik × (1 − fire) · Litre = alan × kat sayısı ÷ pratik yayılma.": "Theoretical spreading rate = volume solids × 10 ÷ DFT · Practical = theoretical × (1 − loss) · Litres = area × number of coats ÷ practical spreading rate."
  });

  Object.assign(D, { "Sıralama": "Sort", "En yeni": "Newest", "Son teklif tarihi yakın": "Bid deadline soonest", "Ada göre (A–Z)": "By name (A–Z)", "Teklif tarihi geçmemiş ihaleler önce": "Open tenders with upcoming deadlines first",
    "Segmente göre filtrele": "Filter by segment", "Tüm segmentler": "All segments", "İhale": "Tender", "Yatırım": "Investment", "Finansman": "Financing", "Anlaşma": "Deal" });
  PAT.push([/^Son teklif (\d{1,2}) (\S+) (\d{4})$/, (m, d, mo, y) => "Bid deadline " + d + " " + (MON[mo] || mo) + " " + y], [/^(\d+) fırsat$/, (m, n) => n + (n === "1" ? " opportunity" : " opportunities")], [/^(.+) filtresini kaldır$/, (m, a) => "Remove " + (D[a] || a) + " filter"]);
  PAT.push([/^(.+?) · (.+)$/, (m) => { const ps = m.split(" · "), out = ps.map(x => D[x] !== undefined ? D[x] : (REGN[x] || x)); return out.join(" · "); }]);
  function tr(s) {
    const t = s.trim(); if (!t) return null;
    if (Object.prototype.hasOwnProperty.call(D, t)) return s.replace(t, D[t]);
    if (REGN[t]) return s.replace(t, REGN[t]);
    for (const [rx, f] of PAT) { const m = t.match(rx); if (m) return s.replace(t, f(...m)); }
    return null;
  }
  const SKIP = ".ncard h3,.pcard h3,.slide h3,.slide p,.dtitle,.body,.why p,.rel b,.lname,.prose .keep,input,textarea,script,style";
  function apply(root) {
    if (lang !== "en") return;
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; const todo = [];
    while ((n = w.nextNode())) { if (n.parentElement && !n.parentElement.closest(SKIP)) todo.push(n); }
    for (const x of todo) { const r = tr(x.nodeValue); if (r !== null && r !== x.nodeValue) x.nodeValue = r; }
    (root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label]") : []).forEach(e => {
      for (const k of ["placeholder", "aria-label"]) { const v = e.getAttribute(k); if (v) { const r = tr(v); if (r !== null && r !== v) e.setAttribute(k, r); } }
    });
  }
  let busy = false;
  const mo = new MutationObserver(() => { if (busy || lang !== "en") return; busy = true; try { apply(document.body); } finally { mo.takeRecords(); busy = false; } });
  function start() { mo.observe(document.body, { childList: true, subtree: true, characterData: true }); document.documentElement.lang = lang; apply(document.body); }
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  window.NPLang = {
    get: () => lang,
    set(l) { lang = l === "en" ? "en" : "tr"; try { localStorage.setItem(KEY, JSON.stringify(lang)); } catch (e) { } document.documentElement.lang = lang; if (window.NPApp && NPApp.rerender) NPApp.rerender(); else location.reload(); },
    t: s => (lang === "en" ? (tr(s) ?? s) : s)
  };
})();
