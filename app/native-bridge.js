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

  if (P.StatusBar) { try { P.StatusBar.setStyle({ style: "DARK" }); } catch (_) {} }
  if (P.SplashScreen) {
    window.addEventListener("load", function () { try { P.SplashScreen.hide(); } catch (_) {} });
  }
})();
