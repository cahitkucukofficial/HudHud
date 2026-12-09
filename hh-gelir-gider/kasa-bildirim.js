/* Gelir Gider Hudhud CK — yerel bildirim köprüsü (iOS).
   Uygulama hatırlatıcıyı window.Capacitor.Plugins.LocalNotifications üzerinden planlar;
   bu dosya resmî @capacitor/local-notifications eklentisini oraya kaydeder. */
(function () {
  var C = window.Capacitor;
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  if (C.Plugins && C.Plugins.LocalNotifications) return;
  if (C.registerPlugin) C.registerPlugin("LocalNotifications");
})();
