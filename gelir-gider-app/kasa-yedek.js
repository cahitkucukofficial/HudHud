/* Gelir Gider Hudhud CK — otomatik yedek köprüsü (iOS ve Android).
   Yedekleri uygulamanın kendi alanına (uygulama Documents klasörü; Dosyalar uygulamasında GÖRÜNMEZ) yazar.
   WebView depolaması işletim sistemi tarafından temizlense bile kalır; iPhone iCloud ve Android Google yedeğine dahildir.
   Resmî @capacitor/filesystem eklentisini kullanır. Kasa kayıt/depolama koduna dokunmaz. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  function eklenti(ad) { return C.registerPlugin ? C.registerPlugin(ad) : (C.Plugins && C.Plugins[ad]); }
  var FS = eklenti("Filesystem");
  if (!FS) return;
  var KOK = "hudhud-yedekler", DIR = "DATA";

  window.KasaYedek = {
    liste: async function () {
      try {
        var l = await FS.readdir({ path: KOK, directory: DIR });
        return (l.files || []).map(function (f) { return { ad: f.name || f, boyut: f.size || 0 }; });
      } catch (e) { return []; }
    },
    yaz: async function (ad, metin) {
      await FS.writeFile({ path: KOK + "/" + ad, data: metin, directory: DIR, encoding: "utf8", recursive: true });
    },
    oku: async function (ad) {
      var r = await FS.readFile({ path: KOK + "/" + ad, directory: DIR, encoding: "utf8" });
      return typeof r.data === "string" ? r.data : null;
    },
    sil: async function (ad) {
      await FS.deleteFile({ path: KOK + "/" + ad, directory: DIR });
    }
  };
})();
