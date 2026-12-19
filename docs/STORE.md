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
4. **Age rating**: tüm sorular "None" → 4+.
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

## Mağaza metinleri

**Ad**: COATNEWS
**Alt başlık (iOS, 30 karakter)**: Boya ve kaplama sektör haberi
**Kısa açıklama (Play, 80 karakter)**: Boya ve kaplama sektörü için haber, proje fırsatı ve protective boya hesabı.

**Açıklama (TR)**
COATNEWS, boya ve kaplama sektöründe çalışanlar için hazırlanmış haber ve fırsat uygulamasıdır.

• Sektör haberleri: Marine, Protective, Toz Boya, Dekoratif ve Enerji segmentlerinde güncel gelişmeler, her 6 saatte bir yenilenir.
• Proje fırsatları: boya ve kaplama ihtiyacı doğurabilecek yatırım ve ihaleler, 0–100 fırsat puanıyla.
• Konum filtresi: bölge, il ya da tüm dünya.
• Protective boya hesabı: çelik tonajından ya da m²'den alan, katman kalınlığı (DFT ⇄ WFT), fire ve maliyet.
• Kaydet ve paylaş: haberleri ve hesapları sakla, tek dokunuşla paylaş.
• Türkçe ve İngilizce.

Hesap açmadan kullanılabilir. Reklam ve izleme yoktur. Her haberde orijinal kaynak ve bağlantı gösterilir.

**Description (EN)**
COATNEWS is a news and opportunity app for the paint and coatings industry.

• Industry news across Marine, Protective, Powder, Decorative and Energy coatings, refreshed every 6 hours.
• Project opportunities: investments and tenders likely to need coatings, scored 0–100.
• Location filter: region, province or worldwide.
• Protective coating calculator: area from steel tonnage or m², DFT ⇄ WFT, loss factor and cost.
• Save and share stories and calculations.
• Turkish and English.

No account required. No ads, no tracking. Every story credits and links its original source.

**Anahtar kelimeler (iOS, 100 karakter)**: boya,kaplama,coatings,marine,protective,toz boya,ihale,proje,DFT,korozyon
**Kategori**: Haberler (ikincil: İş)

## İnceleme riskleri ve alınan önlemler

| Kural | Risk | Durum |
|---|---|---|
| Apple 4.2 Minimum işlevsellik ("web sitesi sarmalayıcı") | Orta | Yerel özellikler: uygulama içi Safari, iOS paylaş menüsü, çevrimdışı kayıtlar, hesaplayıcı, Android geri tuşu. İnceleme notunda hesaplayıcı ve kayıtlar vurgulanmalı. |
| Apple 5.1.1(v) / Play hesap silme | Yüksek | Uygulama içi "Hesabımı sil" + web sayfası eklendi. Supabase'de `delete_my_account()` fonksiyonu uygulanmalı (`supabase/migrations/20261209170000_delete_my_account.sql`). |
| Apple 2.1 / 2.2 tamamlanmamış özellik | Orta | "Apple ile giriş, App Store sürümünde açılacak" düğmesi ve "Bildirimler App Store sürümünde" yazısı kaldırıldı. |
| Apple 4.8 Sign in with Apple | Düşük | Yalnızca e-posta girişi var, üçüncü taraf giriş yok, gerekmiyor. |
| Apple 5.2 / Play içerik hakları | Orta | Haberler özet + kaynak bağlantısı; fotoğraflar Wikimedia Commons lisanslı ve uygulamada kaynak gösteriliyor. Marka adları (Jotun vb.) logo olarak kullanılmıyor. |
| Play yeni kişisel hesap kuralı | Yüksek (süre) | 12 testçi × 14 gün kapalı test şart; takvime eklenmeli. |
| Play hedef API | Düşük | targetSdk 36 (Android 16). |
