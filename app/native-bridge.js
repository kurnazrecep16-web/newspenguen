/* COATNEWS iOS/Android köprüsü: yalnızca uygulama içinde (Capacitor) çalışır, web sitesini etkilemez. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var P = C.Plugins || {};

  // Dış haber linklerini uygulama içi Safari görünümünde aç
  window.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[target="_blank"], a[href^="http"]');
    if (a && P.Browser && /^https?:/i.test(a.href)) {
      e.preventDefault();
      e.stopPropagation();
      P.Browser.open({ url: a.href, presentationStyle: "popover" });
      return;
    }
    // "Linki kopyala" yerine iOS paylaş menüsü
    var c = e.target.closest && e.target.closest("[data-copy]");
    if (c && P.Share) {
      e.preventDefault();
      e.stopPropagation();
      var url = c.dataset.copy;
      P.Share.share({ title: "COATNEWS", url: url, dialogTitle: "Haberi paylaş" }).catch(function () {});
    }
  }, true);

  // Android geri tuşu / geri hareketi: açık alt sayfayı kapat, yoksa bir ekran geri git, ana ekrandaysa uygulamayı arka plana al
  if (P.App && P.App.addListener) {
    P.App.addListener("backButton", function () {
      var sh = document.getElementById("sheet");
      if (sh && !sh.hidden && window.NPApp && NPApp.ui && NPApp.ui.closeSheet) return NPApp.ui.closeSheet();
      var A = window.NPApp;
      if (A && A.state && A.state.stack && A.state.stack.length > 1) return A.back();
      if (A && A.cur && A.cur().name !== "home" && A.tab) return A.tab("home");
      if (P.App.minimizeApp) P.App.minimizeApp(); else if (P.App.exitApp) P.App.exitApp();
    });
  }

  // Açık tema: koyu durum çubuğu yazısı
  if (P.StatusBar) { try { P.StatusBar.setStyle({ style: "LIGHT" }); } catch (_) {} }

  // Dokunma geri bildirimi: kaydet, sekme ve ana düğmelerde hafif titreşim
  if (P.Haptics) {
    document.addEventListener("click", function (e) {
      var t = e.target.closest && e.target.closest("[data-bm],[data-tab],[data-seg],.btn,.tab");
      if (t) { try { P.Haptics.impact({ style: t.matches("[data-bm]") ? "MEDIUM" : "LIGHT" }); } catch (_) {} }
    }, { passive: true });
  }

  // Yerel bildirimler: günlük bülten, haftalık özet, kayıtlı ihaleler için son teklif hatırlatması
  var LN = P.LocalNotifications;
  window.NPNative = {
    syncNotifs: async function (prefs, tenders) {
      if (!LN) return;
      try {
        prefs = prefs || {};
        var want = prefs.daily || prefs.weekly || (prefs.tender && tenders && tenders.length);
        var perm = await LN.checkPermissions();
        if (perm.display !== "granted") {
          if (!want || perm.display === "denied") return;
          perm = await LN.requestPermissions();
          if (perm.display !== "granted") return;
        }
        var pend = await LN.getPending();
        if (pend.notifications && pend.notifications.length) await LN.cancel({ notifications: pend.notifications.map(function (n) { return { id: n.id }; }) });
        var list = [];
        if (prefs.daily) list.push({ id: 1, title: "COATNEWS", body: "Bugünün proje fırsatları ve sektör haberleri hazır.", schedule: { on: { hour: 9, minute: 0 }, allowWhileIdle: true } });
        if (prefs.weekly) list.push({ id: 2, title: "COATNEWS haftalık özet", body: "Geçen haftanın öne çıkan fırsatlarına göz at.", schedule: { on: { weekday: 2, hour: 9, minute: 5 }, allowWhileIdle: true } });
        if (prefs.tender && tenders) {
          var now = Date.now();
          tenders.slice(0, 40).forEach(function (t, k) {
            var d = new Date(String(t.deadline).slice(0, 10) + "T09:00:00"); d.setDate(d.getDate() - 2);
            if (d.getTime() > now) list.push({ id: 1000 + k, title: "Son teklife 2 gün kaldı", body: t.title, schedule: { at: d, allowWhileIdle: true }, extra: { id: t.id } });
          });
        }
        if (list.length) await LN.schedule({ notifications: list });
      } catch (_) {}
    }
  };
  /* PDF'i önbelleğe yazıp iOS/Android paylaş menüsüyle kaydettir (Dosyalar'a kaydet, Mail, WhatsApp...) */
  /* Koyu başlıklı ekranlarda (Risk) durum çubuğu yazısı açık renk olur */
  window.NPNative.setBar = function (dark) { try { if (P.StatusBar) P.StatusBar.setStyle({ style: dark ? "DARK" : "LIGHT" }); } catch (_) {} };
  window.NPNative.savePdf = async function (name, b64) {
    try {
      if (!P.Filesystem || !P.Share) throw 0;
      var w = await P.Filesystem.writeFile({ path: name, data: b64, directory: "CACHE" });
      await P.Share.share({ title: name, files: [w.uri], dialogTitle: "PDF'i kaydet veya paylaş" });
    } catch (_) {
      var a = document.createElement("a"); a.href = "data:application/pdf;base64," + b64; a.download = name; document.body.appendChild(a); a.click(); a.remove();
    }
  };
  if (LN && LN.addListener) {
    LN.addListener("localNotificationActionPerformed", function (ev) {
      var id = ev && ev.notification && ev.notification.extra && ev.notification.extra.id;
      var A = window.NPApp; if (!A) return;
      if (id && A.go) A.go("news", { id: id }); else if (A.tab) A.tab("home");
    });
  }
  if (P.SplashScreen) {
    window.addEventListener("load", function () { try { P.SplashScreen.hide(); } catch (_) {} });
  }
})();
