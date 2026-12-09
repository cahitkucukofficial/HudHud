/* Kasa Defteri CK — iOS satın alma köprüsü.
   Uygulama paketinden ÖNCE yüklenmeli (index.html'de uygulama betiğinden önce <script>).
   Yalnızca yerel (native) uygulamada çalışır; web/önizlemede window.KasaMagaza tanımlanmaz. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  var N = C.registerPlugin ? C.registerPlugin("KasaMagaza") : (C.Plugins && C.Plugins.KasaMagaza);
  if (!N) return;
  window.KasaMagaza = {
    urunler: function () { return N.urunler().then(function (r) { return (r && r.urunler) || []; }); },
    satinAl: function (planId) { return N.satinAl({ planId: planId }).then(function (r) { return !!(r && r.basarili); }); },
    geriYukle: function () { return N.geriYukle().then(function (r) { return r && r.pro ? (r.plan || true) : false; }); },
    proDurumu: function () { return N.proDurumu(); },
    abonelikYonet: function () { return N.abonelikYonet(); },
    ikonDegistir: function (ad) { return N.ikonDegistir({ ad: ad }).then(function (r) { return (r && r.ad) || "varsayilan"; }); },
    biyometrikDurum: function () { return N.biyometrikDurum(); },
    biyometrikDogrula: function (neden) { return N.biyometrikDogrula({ neden: neden || "" }).then(function (r) { return !!(r && r.basarili); }); },
    ikonAdi: function () { return N.ikonAdi().then(function (r) { return (r && r.ad) || "varsayilan"; }); }
  };
  N.addListener("proDegisti", function (d) {
    window.dispatchEvent(new CustomEvent("kasa-pro", { detail: d }));
  });
})();
