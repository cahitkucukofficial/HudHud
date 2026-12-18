/* Gelir Gider Hudhud CK — dosya paylaşma/kaydetme köprüsü (iOS).
   Dosyayı geçici klasöre yazar ve iOS "Paylaş" menüsünü açar (Dosyalar'a kaydet, AirDrop, e-posta...).
   Resmî @capacitor/filesystem ve @capacitor/share eklentilerini kullanır.
   Kullanıcı menüyü iptal ederse hata fırlatır (uygulama yedeği "alındı" saymaz). */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  function eklenti(ad) { return C.registerPlugin ? C.registerPlugin(ad) : (C.Plugins && C.Plugins[ad]); }
  var FS = eklenti("Filesystem"), SH = eklenti("Share");
  if (!FS || !SH) return;
  var KOK = "disari-aktar";

  function blobBase64(blob) {
    return new Promise(function (res, rej) {
      var r = new FileReader();
      r.onload = function () { var s = String(r.result || ""); res(s.slice(s.indexOf(",") + 1)); };
      r.onerror = function () { rej(r.error); };
      r.readAsDataURL(blob);
    });
  }
  // Önceki dışa aktarmaların kalıntılarını temizle (güncel olanı silme: AirDrop/Dosyalar kopyalaması sürüyor olabilir)
  async function eskileriTemizle() {
    try {
      var l = await FS.readdir({ path: KOK, directory: "CACHE" });
      var sinir = Date.now() - 3600000;
      for (var i = 0; i < l.files.length; i++) {
        var ad = l.files[i].name || l.files[i];
        if (Number(ad) && Number(ad) < sinir) { try { await FS.rmdir({ path: KOK + "/" + ad, directory: "CACHE", recursive: true }); } catch (e) {} }
      }
    } catch (e) {}
  }

  window.HudhudMagaza = window.HudhudMagaza || {};
  window.HudhudMagaza.paylas = async function (blob, dosyaAdi) {
    eskileriTemizle();
    var yol = KOK + "/" + Date.now() + "/" + dosyaAdi;
    var veri = await blobBase64(blob);
    var yazilan = await FS.writeFile({ path: yol, data: veri, directory: "CACHE", recursive: true });
    await SH.share({ title: dosyaAdi, url: yazilan.uri });
  };
})();
