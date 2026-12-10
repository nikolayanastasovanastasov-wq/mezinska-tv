/* ================================================================
   МЕЗИНСКА ТВ — НАСТРОЙКИ
   Това е единственият файл, който се сменя за всеки гост.
   ================================================================ */
window.MEZ_CONFIG = {
  // Името на госта на началния екран. Празно "" = само „Добре дошли“.
  guest: "",

  // Денят на освобождаване (година-месец-ден), напр. "2026-12-08". Празно "" = без напомняне.
  // Вечерта преди (от 17:00) и сутринта до часа на освобождаване най-отгоре излиза ред
  // „Преди да тръгнете“ + „Елате пак“.
  checkout: "",
  checkoutTime: "11:00",

  // Wi-Fi във вилата. QR кодът се генерира от build_qr.py.
  // Паролата НЕ се показва с текст на екрана, само в QR кода.
  wifiName: "A1_4283",
  showWifiPassword: true,
  wifiPassword: "4C6ACD2562",

  // Телефон за връзка с домакина
  hostName: "Ники",
  hostPhone: "+359 878 30 35 38",

  // Отстъпка за повторно посещение (празно = не се показва)
  returnDiscount: "10%",

  // След колко минути без дистанционно да тръгне режим „камина“
  idleMinutes: 3,

  // Език по подразбиране: "bg" или "en"
  lang: "bg"
};

/* ----------------------------------------------------------------
   Гостът идва автоматично от приложението за резервации
   (app.spavillamezinska.com). Ако по-горе е написано име на ръка — то печели.
   Показва се само първото име и датата на напускане.
   ---------------------------------------------------------------- */
(function () {
  var C = window.MEZ_CONFIG, URL = 'https://app.spavillamezinska.com/tv.php?k=c56a45fd1163a925';
  if (C.guest) return;
  function apply(o) { if (!o) return; C.guest = o.guest || ''; C.checkout = o.checkout || ''; if (o.lang === 'bg' || o.lang === 'en') C.lang = o.lang; }
  var cache = null; try { cache = localStorage.getItem('mz_gost'); } catch (e) { }
  try { apply(JSON.parse(cache || 'null')); } catch (e) { }
  function check() {
    var x = new XMLHttpRequest();
    x.open('GET', URL + '&t=' + Date.now()); x.timeout = 8000;
    x.onload = function () {
      if (x.status !== 200) return;
      var o; try { o = JSON.parse(x.responseText); } catch (e) { return; }
      var nov = JSON.stringify({ guest: o.guest || '', checkout: o.checkout || '', lang: o.lang || '' });
      if (nov === (cache || JSON.stringify({ guest: '', checkout: '', lang: '' }))) return;
      try { localStorage.setItem('mz_gost', nov); } catch (e) { }
      cache = nov; location.reload();   // смяна на госта → начален екран с новото име
    };
    x.send();
  }
  setTimeout(check, 3000);
  setInterval(check, 20 * 60000);
})();
