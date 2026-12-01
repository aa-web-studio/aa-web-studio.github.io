/*
  Курс BYN→$→₽ обновляется автоматически раз в сутки
  (GitHub Actions ходит на belarusbank.by и пишет js/fx.json).
  Здесь сайт подхватывает свежий файл и перерисовывает цены.
  Если файл не скачался — остаются запасные цифры из projects-data.js.
*/
(function () {
  fetch("js/fx.json?d=" + Date.now())
    .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
    .then(function (fx) {
      if (!fx || !fx.bynUsd || !fx.usdRub) return;
      FX_BYN.bynUsd = fx.bynUsd;
      FX_BYN.usdRub = fx.usdRub;
      document.dispatchEvent(new CustomEvent("fx-update"));
    })
    .catch(function () {});
})();
