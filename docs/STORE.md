# COATNEWS: App Store ve Google Play'e çıkış

Uygulama tek kod tabanından (Capacitor 8) iki mağazaya çıkar:

| | iOS | Android |
|---|---|---|
| Kimlik | `io.github.kurnazrecep16.coatnews` | `io.github.kurnazrecep16.coatnews` |
| Proje | `ios/` | `android/` |
| Derleme | `.github/workflows/ios-testflight.yml` (macOS) | `.github/workflows/android-play.yml` (Ubuntu) |
| Çıktı | TestFlight → App Store incelemesi | Deneme APK + imzalı AAB → Play (internal → production) |
| Sürüm | 1.0.0, derleme no = Actions çalışma no | 1.0.0, versionCode = Actions çalışma no |

Her iki akış `main`'de `app/`, `ios/`, `android/`, `scripts/` değiştiğinde ve elle ("Run workflow") çalışır. Zamanlanmış haber güncellemeleri (yalnızca `index.html`) derleme tetiklemez; haber verisi derleme anında `index.html`'den alınır, uygulama açılışta Supabase'den güncel haberleri de çeker.

## Herkese açık sayfalar (mağaza formlarına girilecek)

- Gizlilik politikası: https://kurnazrecep16-web.github.io/newspenguen/legal/privacy.html
- Destek: https://kurnazrecep16-web.github.io/newspenguen/legal/support.html
- Hesap silme (Google Play zorunlu): https://kurnazrecep16-web.github.io/newspenguen/legal/delete-account.html

Sayfalardaki `__DESTEK_EPOSTA__` yerine yayından önce gerçek destek e-postası yazılır.

## Apple: App Store

1. Apple Developer Program (99 USD/yıl) ve App Store Connect kaydı, API anahtarı, 4 GitHub Secret: `IOS.md`.
2. Akış imzalı derlemeyi TestFlight'a yükler. Mağazaya çıkış: App Store Connect › uygulama › **iOS App 1.0** › derlemeyi seç › **Add for Review** › **Submit**. İnceleme genelde 1–3 gün.
3. **App Privacy** (Uygulama gizliliği) cevapları:
   - Veri toplanıyor mu? **Evet**
   - Contact Info › **Name** ve **Email Address**: amaç **App Functionality**, kimliğe bağlı (**Linked to user**), izleme için **hayır**.
   - Başka veri türü yok. Tracking: **Hayır**.
4. **Age rating**: soruları uygulamanın gerçek içeriğine göre yanıtla (Ocak 2027 itibarıyla yeni sorular var; sonucu Apple hesaplar).
5. **Export compliance**: Info.plist'te `ITSAppUsesNonExemptEncryption = false` var, soru sorulmaz.
6. **App Review Information** › Sign-in required: hayır (misafir modu var). Yine de inceleyici için bir test hesabı yazmak iyi olur.
7. Ekran görüntüleri: 6.9" iPhone (1320×2868) en az 1, en fazla 10.

## Google: Play Store

1. Google Play Console geliştirici hesabı (tek seferlik 25 USD): https://play.google.com/console/signup. Kişisel hesaplarda kimlik doğrulama gerekir.
   - **Yeni kişisel hesaplar** üretime çıkmadan önce **en az 12 testçiyle 14 gün kapalı test** yapmak zorunda. Şirket (organization) hesabında bu kural yok (D-U-N-S numarası gerekir).
2. Uygulama oluştur: ad COATNEWS, varsayılan dil Türkçe, Uygulama, Ücretsiz.
3. **Yükleme anahtarı** (bir kere, bilgisayarda Java varsa):
   ```
   keytool -genkeypair -v -keystore coatnews-upload.jks -alias coatnews -keyalg RSA -keysize 2048 -validity 10000
   base64 -i coatnews-upload.jks | pbcopy        # Mac (Windows: certutil -encode)
   ```
   GitHub Secrets: `ANDROID_KEYSTORE_BASE64`, `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (= coatnews), `ANDROID_KEY_PASSWORD` (aynı şifreyse boş bırakılabilir). Play App Signing açık olduğu için anahtar kaybolursa Play Console'dan sıfırlanabilir, yine de dosyayı sakla.
4. **İlk AAB elle yüklenir**: Actions › Android Play › son çalışma › `coatnews-release-aab` indir › Play Console › Test › Dahili test › Yeni sürüm › yükle.
5. Otomatik yükleme için servis hesabı: Google Cloud'da servis hesabı + JSON anahtar oluştur, Play Console › Kullanıcılar ve izinler › davet et (Sürümleri yayınla yetkisi). JSON'un tamamı → `PLAY_SERVICE_ACCOUNT_JSON` secret'ı. Sonra her `main` derlemesi dahili teste gider; üretime "Run workflow" › track `production` (taslak olarak, Console'dan "İncelemeye gönder").
6. **Veri güvenliği (Data safety)** cevapları:
   - Veri toplanıyor mu? **Evet**. Paylaşılıyor mu? **Hayır**.
   - Aktarımda şifreleniyor: **Evet** (HTTPS). Silme isteği: **Evet** (uygulama içi + web sayfası).
   - Kişisel bilgiler › **Ad** ve **E-posta adresi**: toplanıyor, isteğe bağlı (misafir modu), amaç **Uygulama işlevi** ve **Hesap yönetimi**.
7. **İçerik derecelendirmesi** anketi: Haber/bilgi uygulaması, şiddet vb. yok → "Herkes / 3+".
8. **Hedef kitle**: 18+ (çocuklara yönelik değil). **Reklam**: içermiyor. **Haber uygulaması** beyanı: Evet, haber uygulaması (yayıncı bilgileri: COATNEWS, iletişim e-postası, gizlilik politikası URL'si).
9. Mağaza görselleri: ikon 512×512, öne çıkan görsel 1024×500, telefon ekran görüntüsü en az 2.

## Mağaza metinleri (28.12.2026 güncel)

**Ad**: COATNEWS
**Alt başlık (iOS, en fazla 30 karakter)**: Boya ve kaplama fırsatları
**Tanıtım metni (iOS, 170 karakter)**: Boya ve kaplama sektöründe yatırım, ihale ve proje fırsatları; sektör haberleri ve protective boya sarfiyat hesabı tek uygulamada.
**Kısa açıklama (Play, 80 karakter)**: Boya ve kaplama sektörü için proje fırsatları, haberler ve boya hesabı.

**Açıklama (TR)**
COATNEWS, boya ve kaplama sektöründe çalışanlar için hazırlanmış proje fırsatı ve haber uygulamasıdır.

• Proje fırsatları: boya ve kaplama ihtiyacı doğurabilecek yatırımlar, ihaleler ve projeler; her fırsatta neden önemli olduğu ve kaynağı.
• Dört segment: Marine, Protective, Powder ve Decorative; fotoğraflı segment kartlarıyla hızlı filtre.
• Sektör haberleri: dünyadan ve Türkiye'den boya-kaplama şirketleri, ürünler ve pazar gelişmeleri.
• Her gün güncellenir; her sabah günlük bülten bildirimi.
• Haber çevirisi: her haberi orijinal dilinde, Türkçe ya da İngilizce okuyun.
• Konum filtresi: il, bölge ya da global.
• Protective boya hesabı: çelik tonajından ya da m²'den alan, DFT ⇄ WFT, fire, litre ve maliyet (USD, EUR, TRY).
• Risk: konkordato ilan eden sektör firmalarının kamuya açık kayıtlardan derlenen listesi.
• Kaydet ve paylaş: haberleri, projeleri ve hesapları saklayın; kayıtlı ihaleler için son teklif hatırlatması alın.
• İnternet yokken son indirilen haberler.
• Türkçe ve İngilizce arayüz.

Hesap açmadan kullanılabilir. Reklam ve izleme yoktur. Her haberde orijinal kaynak ve bağlantı gösterilir.

**Description (EN)**
COATNEWS is a project-opportunity and news app for people working in the paint and coatings industry.

• Project opportunities: investments, tenders and projects likely to need coatings, each with why it matters and its source.
• Four segments: Marine, Protective, Powder and Decorative, with quick photo filters.
• Industry news: coatings companies, products and market developments from Türkiye and worldwide.
• Updated daily, with a morning bulletin notification.
• Story translation: read every story in its original language, Turkish or English.
• Location filter: province, region or global.
• Protective coating calculator: area from steel tonnage or m², DFT ⇄ WFT, loss factor, litres and cost (USD, EUR, TRY).
• Risk: a list of sector companies in concordat proceedings in Türkiye, compiled from public records.
• Save and share stories, projects and calculations; get a reminder before a saved tender closes.
• Recently downloaded stories stay available offline.
• Turkish and English interface.

No account required. No ads, no tracking. Every story credits and links its original source.

**Yenilikler (1.0)**: İlk sürüm: proje fırsatları, sektör haberleri, haber çevirisi, günlük bülten bildirimi ve protective boya hesabı.
**Anahtar kelimeler (iOS, 100 karakter)**: boya,kaplama,coatings,marine,protective,toz boya,ihale,proje,DFT,korozyon,fırsat
**Kategori**: Haberler (ikincil: İş)
**Telif**: © 2026 COATNEWS

**Ekran görüntüleri (6,9", 1320×2868)**: `docs/store/screenshots/` (01 ana sayfa, 02 segmentler, 03 fırsatlar, 04 fırsat detayı, 05 haberler, 06 boya hesabı, 07 boya sistemi, 08 hesap sonucu). Apple bu boyuttan diğer iPhone boyutlarını kendisi üretir.

**İnceleme notu (App Review Information › Notes)**
COATNEWS is a coatings-industry tool, not a website wrapper. Native features: daily local notifications (morning bulletin, saved-tender deadline reminders), in-app Safari view for sources, iOS share sheet, haptics, offline cache of the latest stories, saved items, and a multi-step protective coating calculator (Hesapla tab). Sign-in is optional (guest mode on the welcome screen). Account deletion: Profile › Hesabımı sil. Content: short summaries with a link to each original source; photos are licensed from Wikimedia Commons and credited in the app (Daha Fazla › Fotoğraf kaynakları).

## İnceleme riskleri ve alınan önlemler

| Kural | Risk | Durum |
|---|---|---|
| Apple 4.2 Minimum işlevsellik ("web sitesi sarmalayıcı") | Orta | Yerel özellikler: günlük yerel bildirim, ihale hatırlatması, uygulama içi Safari, iOS paylaş menüsü, dokunma titreşimi, çevrimdışı önbellek, hesaplayıcı, Android geri tuşu. İnceleme notunda hesaplayıcı ve kayıtlar vurgulanmalı. |
| Apple 5.1.1(v) / Play hesap silme | Yüksek | Uygulama içi "Hesabımı sil" + web sayfası eklendi. Supabase'de `delete_my_account()` fonksiyonu kuruldu (28.12.2026). |
| Apple 2.1 / 2.2 tamamlanmamış özellik | Orta | "Apple ile giriş, App Store sürümünde açılacak" düğmesi ve "Bildirimler App Store sürümünde" yazısı kaldırıldı. |
| Apple 4.8 Sign in with Apple | Düşük | Yalnızca e-posta girişi var, üçüncü taraf giriş yok, gerekmiyor. |
| Apple 5.2 / Play içerik hakları | Orta | Haberler özet + kaynak bağlantısı; fotoğraflar Wikimedia Commons lisanslı ve uygulamada kaynak gösteriliyor. Marka adları (Jotun vb.) logo olarak kullanılmıyor. |
| Play yeni kişisel hesap kuralı | Yüksek (süre) | 12 testçi × 14 gün kapalı test şart; takvime eklenmeli. |
| Play hedef API | Düşük | targetSdk 36 (Android 16). |
