/* Мезинска ТВ — логика. Без библиотеки; пише се за по-стари браузъри на телевизори (Tizen). */
(function () {
  'use strict';
  var C = window.MEZ_CONFIG, D = window.MEZ_DATA;
  var lang = C.lang === 'en' ? 'en' : 'bg';
  var view = 'home', lastMenu = 0, sectionIdx = 0, weather = null, detailOpen = false, lastCard = null, rowPos = {};
  var $ = function (id) { return document.getElementById(id); };
  var T = function (k) { return D.ui[lang][k]; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- мащаб към екрана ---------- */
  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    var st = $('stage');
    st.style.transform = Math.abs(s - 1) < 0.01 ? 'none' : 'scale(' + s + ')';
    st.style.left = ((window.innerWidth - 1920 * s) / 2) + 'px';
    st.style.top = ((window.innerHeight - 1080 * s) / 2) + 'px';
  }
  window.addEventListener('resize', fit);
  window.addEventListener('load', fit);
  setInterval(fit, 2000);

  /* ---------- фон с плавна смяна ---------- */
  var bgFlip = false, bgCur = '';
  function setBg(src) {
    if (src === bgCur) return; bgCur = src;
    var a = $(bgFlip ? 'bgA' : 'bgB'), b = $(bgFlip ? 'bgB' : 'bgA');
    a.style.backgroundImage = 'url("' + src + '")'; a.className = 'bgl on'; b.className = 'bgl';
    bgFlip = !bgFlip;
  }

  /* ---------- икони ---------- */
  var ICON = {
    home: '<path d="M4 11 12 4l8 7"/><path d="M6 10v10h12V10"/><path d="M10 20v-6h4v6"/>',
    spa: '<path d="M12 20c-4 0-7-2.5-7-6 3 0 5 1 7 3 2-2 4-3 7-3 0 3.5-3 6-7 6z"/><path d="M12 17c-1.6-2-1.6-5 0-8 1.6 3 1.6 6 0 8z"/><path d="M8 5c0 1 1 1.5 1 2.5M12 3c0 1 1 1.5 1 2.5M16 5c0 1 1 1.5 1 2.5"/>',
    pin: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
    help: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M5.6 5.6l3.6 3.6M14.8 14.8l3.6 3.6M18.4 5.6l-3.6 3.6M9.2 14.8l-3.6 3.6"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.7 5.7 3.7 9s-1.2 6.3-3.7 9c-2.5-2.7-3.7-5.7-3.7-9S9.5 5.7 12 3z"/>'
  };
  /* пиктограми за картите (линейни, 24×24) */
  var PIC = {
    thermo: '<path d="M10 14.5V5a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z"/><path d="M12 9v7"/><circle cx="12" cy="17.5" r="1.4"/>',
    drop: '<path d="M12 3s-6 6.6-6 11a6 6 0 0 0 12 0c0-4.4-6-11-6-11z"/><path d="M9 15a3 3 0 0 0 3 3"/>',
    fire: '<path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.4 2.6-5.3 3.6-8.8 1.8 1.3 2.4 3 2.4 4.6 1-.6 1.6-1.8 1.7-3.1 2.4 1.9 5.3 4.3 5.3 7.3 0 3.6-2.6 6.2-6.5 6.2z"/><path d="M12 21c-1.6 0-2.7-1.1-2.7-2.6 0-1.6 1.4-2.4 2.7-4 1.3 1.6 2.7 2.4 2.7 4 0 1.5-1.1 2.6-2.7 2.6z"/>',
    coffee: '<path d="M5 9h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5V9z"/><path d="M16 10.5h1.5a2.3 2.3 0 0 1 0 4.6H16"/><path d="M8.5 3.5c0 1.2 1 1.4 1 2.6M12 3.5c0 1.2 1 1.4 1 2.6"/><path d="M4 21.5h14"/>',
    pantry: '<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 12h16M12 3v18"/><path d="M10 7.5v1.5M14 7.5v1.5M10 15v1.5M14 15v1.5"/>',
    tv: '<rect x="2.5" y="5" width="19" height="12" rx="1.5"/><path d="M8 21h8M12 17v4"/><path d="M9 8.5l2.2 2.5L9 13.5"/>',
    grill: '<path d="M4 9h16a8 8 0 0 1-16 0z"/><path d="M8 16.5 6 21.5M16 16.5l2 5M12 17v4.5"/><path d="M8 3.5c0 1.2 1 1.5 1 2.8M12 3c0 1.2 1 1.5 1 2.8M16 3.5c0 1.2 1 1.5 1 2.8"/>',
    awning: '<path d="M3 4h18l-2 7H5L3 4z"/><path d="M5 11c0 1.4 1.1 2.3 2.3 2.3S9.7 12.4 9.7 11M9.7 11c0 1.4 1.1 2.3 2.3 2.3s2.3-.9 2.3-2.3M14.3 11c0 1.4 1.1 2.3 2.3 2.3S19 12.4 19 11"/><path d="M12 13.3V21M8 21h8"/>',
    tub: '<path d="M3 11h18v3a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-3z"/><path d="M7 4.5c0 1.2 1 1.5 1 2.8M12 3.5c0 1.2 1 1.5 1 2.8M17 4.5c0 1.2 1 1.5 1 2.8"/><path d="M6 14.5h2M11 14.5h2M16 14.5h2"/>',
    cover: '<path d="M3 15h18v2.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5V15z"/><path d="M4 12l8-6 8 6"/><path d="M12 6v-2.5"/>',
    sauna: '<path d="M4 21V9l8-5.5L20 9v12z"/><path d="M8.5 21v-5h7v5"/><path d="M9.5 9c0 1 .8 1.2.8 2.2M12 8c0 1 .8 1.2.8 2.2M14.5 9c0 1 .8 1.2.8 2.2"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    food: '<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5a2 2 0 0 0 2 2M11 3v5a2 2 0 0 1-2 2"/><path d="M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
    shop: '<path d="M4 9h16l-1.3-5H5.3L4 9z"/><path d="M4 9c0 1.4 1.2 2.5 2.7 2.5S9.3 10.4 9.3 9c0 1.4 1.2 2.5 2.7 2.5s2.7-1.1 2.7-2.5c0 1.4 1.2 2.5 2.6 2.5S20 10.4 20 9"/><path d="M5.5 11.5V21h13v-9.5"/><path d="M10 21v-5h4v5"/>',
    village: '<path d="M2.5 21h19"/><path d="M4 21v-8l5-4 5 4v8"/><path d="M14 13l3.5-3 3.5 3v8"/><path d="M7.5 21v-4h3v4"/><path d="M9 9V5.5M7.7 6.8h2.6"/>',
    gondola: '<path d="M2.5 4.5 21.5 9"/><path d="M12 6.8v3.2"/><rect x="7" y="10" width="10" height="10" rx="2"/><path d="M7 14h10M12 10v4"/>',
    cave: '<path d="M2.5 20.5C3.5 10 7 4.5 12 4.5S20.5 10 21.5 20.5z"/><path d="M8 20.5c0-4.5 1.8-8 4-8s4 3.5 4 8"/><path d="M12 4.5v2.2M9.5 5v1.6M14.5 5v1.6"/>',
    cart: '<path d="M2.5 4h2.6l2.2 10.5h10.4l2-7.5H6.2"/><circle cx="9" cy="19" r="1.6"/><circle cx="17" cy="19" r="1.6"/>',
    phone: '<path d="M6.6 3.5H9l1.4 4-2 1.3a11 11 0 0 0 6.3 6.3l1.3-2 4 1.4v2.4a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z"/>',
    bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/>',
    leak: '<path d="M3 6h9a3 3 0 0 1 3 3v1"/><path d="M3 3.5v5"/><path d="M15 13.5s-2.5 2.8-2.5 4.6a2.5 2.5 0 0 0 5 0c0-1.8-2.5-4.6-2.5-4.6z"/><path d="M19.5 10s-1.3 1.4-1.3 2.4a1.3 1.3 0 0 0 2.6 0c0-1-1.3-2.4-1.3-2.4z"/>',
    tubx: '<path d="M3 11h18v3a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6v-3z"/><path d="M8 3.5l8 6M16 3.5l-8 6"/>',
    gas: '<rect x="6.5" y="7" width="11" height="14" rx="4"/><path d="M9.5 7V4h5v3M8 3.5h8"/><path d="M12 11.5v3.5M12 17.5v.2"/>',
    sos: '<circle cx="12" cy="12" r="9"/><path d="M12 7v10M7 12h10"/>',
    crown: '<path d="M3.5 8l4.3 4 4.2-7 4.2 7 4.3-4-1.8 10.5H5.3z"/><path d="M5.3 21h13.4"/>',
    car: '<path d="M4 16v-4l2-5h12l2 5v4"/><path d="M3 16h18v3h-2.5M5.5 19H3v-3"/><circle cx="7.5" cy="16" r="1.6"/><circle cx="16.5" cy="16" r="1.6"/><path d="M4 12h16"/>',
    trash: '<path d="M4 6.5h16M9.5 6.5V4h5v2.5"/><path d="M6 6.5l1 14h10l1-14"/><path d="M10 10.5v6M14 10.5v6"/>',
    umbrella: '<path d="M3 11a9 9 0 0 1 18 0z"/><path d="M12 2v1M12 11v8.5a1.5 1.5 0 0 0 3 0"/><path d="M7.5 11c0-3 1.5-6.5 4.5-8M16.5 11c0-3-1.5-6.5-4.5-8"/>',
    armchair: '<path d="M6 11V7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v4"/><path d="M4 11a2 2 0 0 1 2 2v2h12v-2a2 2 0 0 1 4 0v5H2v-5a2 2 0 0 1 2-2z"/><path d="M5 18v2.5M19 18v2.5"/>',
    washer: '<rect x="4" y="2.5" width="16" height="19" rx="2"/><path d="M4 7h16"/><circle cx="12" cy="14" r="4.5"/><path d="M9.5 14.5c1 .8 2 .8 3 0s2-.8 3 0"/><path d="M7 4.8h.1M10 4.8h.1"/>',
    snow: '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6"/><path d="M9.5 4l2.5 2.5L14.5 4M9.5 20l2.5-2.5 2.5 2.5"/>',
    extinguisher: '<path d="M8 9.5a4 4 0 0 1 8 0V21H8z"/><path d="M12 5.5V3M9 3h6.5l2.5 2"/><path d="M8 13h8"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0"/><circle cx="12" cy="19" r="1.2"/>',
    bed: '<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11.3" r="2"/>',
    sofa: '<path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3"/><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z"/><path d="M5 18v2M19 18v2"/>',
    towel: '<path d="M6 4h12v16H6z"/><path d="M6 8h12M6 16h12"/><path d="M4 4h16"/>',
    cushion: '<path d="M4 7c3-1.5 13-1.5 16 0 1.5 3 1.5 7 0 10-3 1.5-13 1.5-16 0-1.5-3-1.5-7 0-10z"/><path d="M8 10.5c2.5 1 5.5 1 8 0"/>',
    bulb: '<path d="M9 17.5h6M10 20.5h4"/><path d="M8.5 14.5a6 6 0 1 1 7 0c-.8.6-1 1.3-1 2.2V17.5h-5v-.8c0-.9-.2-1.6-1-2.2z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/>',
    key: '<circle cx="7.5" cy="14.5" r="4"/><path d="M10.5 11.5 20 2.5M16.5 6l2.5 2.5M14 8.5l2 2"/>'
  };
  function pic(n) { return '<svg viewBox="0 0 24 24">' + (PIC[n] || PIC.star) + '</svg>'; }
  function icon(n) { return '<svg viewBox="0 0 24 24">' + (ICON[n] || PIC[n] || '') + '</svg>'; }
  var WX = {
    sun: '<circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',
    part: '<path d="M8 6.5V5M3.8 8.3l1 1M12.2 8.3l-1 1"/><path d="M5.2 13a3.2 3.2 0 0 1 5.9-2.2"/><path d="M8 19h9a3.5 3.5 0 0 0 .3-7 5 5 0 0 0-9.6 1.2A2.9 2.9 0 0 0 8 19z"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 18z"/>',
    fog: '<path d="M7 13h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 13z"/><path d="M4 17h16M6 20.5h12"/>',
    rain: '<path d="M7 14h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 14z"/><path d="M8 17l-1 3M12 17l-1 3M16 17l-1 3"/>',
    snow: '<path d="M7 13h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 13z"/><path d="M8 17v.1M12 16v.1M16 17v.1M10 20v.1M14 20v.1"/>',
    storm: '<path d="M7 13h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.3A3.4 3.4 0 0 0 7 13z"/><path d="M12.5 14l-2.5 4h3l-2 4"/>'
  };
  var WXD = {
    bg: { sun: 'Слънчево', part: 'Разкъсана облачност', cloud: 'Облачно', fog: 'Мъгла', rain: 'Дъжд', snow: 'Сняг', storm: 'Гръмотевици' },
    en: { sun: 'Sunny', part: 'Partly cloudy', cloud: 'Cloudy', fog: 'Fog', rain: 'Rain', snow: 'Snow', storm: 'Thunderstorm' }
  };
  function wxKind(c) {
    if (c === 0 || c === 1) return 'sun'; if (c === 2) return 'part'; if (c === 3) return 'cloud';
    if (c === 45 || c === 48) return 'fog'; if ((c >= 71 && c <= 77) || c === 85 || c === 86) return 'snow';
    if (c >= 95) return 'storm'; return 'rain';
  }

  /* ---------- часовник ---------- */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function tick() {
    var d = new Date(), t = pad(d.getHours()) + ':' + pad(d.getMinutes());
    $('time').textContent = t;
    $('date').textContent = T('days')[d.getDay()] + ' · ' + d.getDate() + ' ' + T('months')[d.getMonth()];
    $('idleTime').textContent = t;
  }

  /* ---------- времето (Open-Meteo, без ключ) ---------- */
  function loadWeather() {
    var u = 'https://api.open-meteo.com/v1/forecast?latitude=' + D.place.lat + '&longitude=' + D.place.lon +
      '&current=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=Europe%2FSofia&forecast_days=4';
    fetch(u).then(function (r) { return r.json(); }).then(function (j) {
      weather = j; showNowTemp();
      var wc = document.querySelector('.gc.k-weather .gt');
      if (wc && weather.current) { var sp = wc.querySelector('span'); if (!sp) { sp = document.createElement('span'); wc.appendChild(sp); } sp.textContent = Math.round(weather.current.temperature_2m) + '°'; }
      if (view === 'around') { var f = cur && cur.getAttribute('data-i'); render(); if (f !== null && !detailOpen) setFocus(document.querySelector('.gc[data-i="' + f + '"]')); }
    }).catch(function () { });
  }
  function showNowTemp() {
    if (!weather || !weather.current) return;
    $('nowTemp').textContent = 'Широка лъка ' + Math.round(weather.current.temperature_2m) + '°';
    if (lang === 'en') $('nowTemp').textContent = 'Shiroka Laka ' + Math.round(weather.current.temperature_2m) + '°';
  }

  /* ---------- меню ---------- */
  function renderMenu() {
    var h = '';
    D.menu.forEach(function (m, i) {
      var bgi = m.img ? '<div class="ti" style="background-image:url(\'' + m.img + '\')"></div>' : '';
      h += '<div class="tile focusable' + (m.img ? ' tph' : '') + (m.id === 'help' ? ' thelp' : '') + '" data-act="open" data-i="' + i + '">' + bgi + icon(m.icon) + '<span class="tl">' + esc(m[lang]) + '</span></div>';
    });
    h += '<div class="tile lang focusable" data-act="lang">' + icon('globe') + '<span class="tl">' + T('langName') + '</span></div>';
    $('menu').innerHTML = h;
  }

  /* ---------- карта (решетка и редове) ---------- */
  function cardHtml(sid, it, i) {
    var c = it[lang], sub = it.dist ? it.dist + ' ' + T(it.unit) : (c.big || '');
    if (it.kind === 'weather' && weather && weather.current) sub = Math.round(weather.current.temperature_2m) + '°';
    var tim = it.thumb || it.img, tp = tim && !it.tile;  // tile → в менюто иконка; thumb → друга снимка в менюто
    return '<div class="gc focusable' + (tp ? ' ph' : ' pg') + (it.kind ? ' k-' + it.kind : '') + (it.tile === 'red' || it.tile === 'warn' ? ' t-' + it.tile : '') + '" data-act="card" data-s="' + sid + '" data-i="' + i + '">' +
      (tp ? '<div class="gi" style="background-image:url(\'' + tim + '\')"></div>' : '<div class="gp">' + pic(it.ic) + '</div>') +
      '<div class="gs"></div><div class="gic">' + pic(it.ic) + '</div>' + (it.flag ? '<div class="flag">' + (lang === 'bg' ? 'Важно' : 'Important') + '</div>' : '') +
      '<div class="gt">' + esc(c.s || c.t) + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div></div>';
  }
  /* ---------- приложения на телевизора (само Samsung) ---------- */
  var TVAPPS = [
    { n: 'A1', bg: '#e30613', fg: '#fff', ids: ['m8TuaGQuqx.A1XploreTV'], b: 'Телевизия · 100+ канала', e: 'TV · 100+ channels' },
    { n: 'HBO max', bg: '#002be7', fg: '#fff', ids: ['5b8c3eb16b.BeamCTVDev', 'cj37Ni3qXM.HBONow'], b: 'Филми и сериали', e: 'Movies and series' },
    { n: 'SkyShowtime', bg: '#111', fg: '#fff', ids: ['skysh0WTIM.SkyShowtime'], b: 'Филми и сериали', e: 'Movies and series' },
    { n: 'NETFLIX', bg: '#000', fg: '#e50914', ids: ['org.tizen.netflix-app', '3201907018807'], b: 'Филми и сериали', e: 'Movies and series' },
    { n: 'YouTube', bg: '#212121', fg: '#ff0000', ids: ['9Ur5IzDKqV.TizenYouTube', '111299001912'], b: 'Видео и музика', e: 'Videos and music' }
  ];
  var TVAPPS_ON = false; /* 06.12 Николай: махнато — бърка гостите */
  function launchTvApp(k) {
    var ids = TVAPPS[k].ids.slice();
    (function next() {
      var id = ids.shift(); if (!id) return;
      try { tizen.application.launch(id, function () { }, next); } catch (e) { next(); }
    })();
  }
  /* ---------- последната вечер: вечерта преди освобождаване и сутринта ---------- */
  (function () { var tt = C.checkoutTime; if (!tt) return; D.sections.info.items.forEach(function (it) { if (it.id === 'leave') { it.bg.big = tt; it.en.big = tt; } }); })();
  function lastStay() {
    if (!C.checkout || !/^\d{4}-\d{2}-\d{2}$/.test(C.checkout)) return null;
    var p = C.checkout.split('-'), tm = (C.checkoutTime || '11:00').split(':');
    var out = new Date(+p[0], +p[1] - 1, +p[2], +tm[0], +(tm[1] || 0));
    var eve = new Date(+p[0], +p[1] - 1, +p[2] - 1, 17, 0), now = new Date();
    if (now < eve || now > out) return null;
    return now.getDate() === out.getDate() ? 'today' : 'tomorrow';
  }
  function lastStayRow(r) {
    var ls = lastStay(); if (!ls) return '';
    var S = D.sections.info, li = -1; S.items.forEach(function (it, i) { if (it.id === 'leave') li = i; }); if (li < 0) return '';
    var tt = C.checkoutTime || '11:00', bg = lang === 'bg';
    var title = ls === 'today' ? (bg ? 'Днес освобождавате до ' + tt : 'Check-out today by ' + tt) : (bg ? 'Утре освобождавате до ' + tt : 'Check-out tomorrow by ' + tt);
    return '<div class="row lastrow" data-r="' + r + '"><div class="rt">' + esc(title) + '</div><div class="strip">' + cardHtml('info', S.items[li], li) +
      '<div class="gc focusable ph" data-act="view" data-v="again"><div class="gi" style="background-image:url(\'' + D.backgrounds.again + '\')"></div><div class="gs"></div><div class="gic">' + pic('heart') + '</div>' +
      '<div class="gt">' + (bg ? 'Елате пак' : 'Come back') + (C.returnDiscount ? '<span>−' + esc(C.returnDiscount) + '</span>' : '') + '</div></div>' +
      '<div class="gc focusable pg" data-act="view" data-v="again"><div class="gp">' + pic('star') + '</div><div class="gt">' + (bg ? 'Оставете отзив' : 'Leave a review') + '</div></div>' +
      '</div></div>';
  }
  /* ---------- редове като в HBO: горе заглавие, отдолу картите ---------- */
  function railsHtml() {
    var h = '<div id="rails" class="rails">', r = 0;
    var lr = lastStayRow(0); if (lr) { h += lr; r++; }
    D.menu.forEach(function (m) {
      var S = D.sections[m.id], cards = '';
      if (S) S.items.forEach(function (it, i) { cards += cardHtml(m.id, it, i); });
      else if (m.id === 'again') cards = '<div class="gc focusable ph" data-act="view" data-v="again"><div class="gi" style="background-image:url(\'' + m.img + '\')"></div><div class="gs"></div><div class="gic">' + pic('heart') + '</div>' +
        '<div class="gt">' + (lang === 'bg' ? 'Следващият престой' : 'Your next stay') + (C.returnDiscount ? '<span>−' + esc(C.returnDiscount) + '</span>' : '') + '</div></div>' +
        '<div class="gc focusable pg" data-act="view" data-v="again"><div class="gp">' + pic('star') + '</div><div class="gt">' + (lang === 'bg' ? 'Оставете отзив' : 'Leave a review') + '</div></div>';
      else return;
      h += '<div class="row' + (m.id === 'help' ? ' help' : '') + '" data-r="' + (r++) + '"><div class="rt">' + esc(m[lang]) + '</div><div class="strip">' + cards + '</div></div>';
      if (m.id === 'spa' && TVAPPS_ON) h += '<div class="row" data-r="' + (r++) + '"><div class="rt">' + (lang === 'bg' ? 'Гледайте' : 'Watch') + '</div><div class="strip">' +
        TVAPPS.map(function (p, k) { return '<div class="gc focusable pg k-app" data-act="app" data-k="' + k + '" style="background:' + p.bg + '"><div class="an" style="color:' + p.fg + '">' + p.n + '</div><div class="gt">' + esc(p[lang]) + '</div></div>'; }).join('') + '</div></div>';
    });
    return h + '</div>';
  }
  var STEP = 374, VIS = 4;
  function scrollRails(el) {
    var row = el && el.closest ? el.closest('.row') : null, rails = $('rails');
    if (!rails) return;
    if (!row) { rails.style.transform = 'translateY(0)'; document.body.classList.remove('scrolled'); Array.prototype.forEach.call(document.querySelectorAll('.row'), function (x) { x.classList.remove('above'); }); return; }
    var r = +row.getAttribute('data-r'), cards = row.querySelectorAll('.gc'), ci = Array.prototype.indexOf.call(cards, el);
    rowPos[r] = ci;
    var off = Math.max(0, Math.min(ci - (VIS - 1), cards.length - VIS)); if (off < 0) off = 0;
    row.querySelector('.strip').style.transform = 'translateX(' + (-off * STEP) + 'px)';
    rails.style.transform = r === 0 ? 'translateY(0)' : 'translateY(' + (-330 - row.offsetTop) + 'px)';
    document.body.classList.toggle('scrolled', r > 0);
    Array.prototype.forEach.call(document.querySelectorAll('.row'), function (x) { x.classList.toggle('above', +x.getAttribute('data-r') < r); });
    var sid = el.getAttribute('data-s'); setBg(D.backgrounds[sid] || D.backgrounds.home);
  }
  function railMove(dx, dy) {
    if (!cur) return focusDefault();
    var row = cur.closest ? cur.closest('.row') : null;
    if (!row) { if (dy > 0) { var first = document.querySelector('.row[data-r="0"] .gc'); setFocus(document.querySelectorAll('.row[data-r="0"] .gc')[rowPos[0] || 0] || first); } else if (dx) move(dx, 0); return; }
    var r = +row.getAttribute('data-r'), cards = row.querySelectorAll('.gc'), ci = Array.prototype.indexOf.call(cards, cur);
    if (dx) { var n = cards[ci + dx]; if (n) setFocus(n); return; }
    if (dy < 0 && r === 0) { setFocus(document.querySelector('.langbtn')); return; }
    var nr = document.querySelector('.row[data-r="' + (r + dy) + '"]'); if (!nr) return;
    var nc = nr.querySelectorAll('.gc'); setFocus(nc[Math.min(rowPos[r + dy] || 0, nc.length - 1)]);
  }

  /* ---------- изгледи ---------- */
  function render() {
    var v = $('view'), h = '';
    document.body.className = (view === 'home' ? 'v-home' : 'v-section') + (document.body.className.indexOf('mouse') >= 0 ? ' mouse' : '');
    $('menu').className = 'hide';
    setBg(D.backgrounds[view] || D.backgrounds.home);
    $('hint').innerHTML = view === 'home'
      ? '<b>▲ ▼ ◀ ▶</b> <b>OK</b>' + esc(T('ok'))
      : (detailOpen ? '' : '<b>◀ ▶ ▲ ▼</b> <b>OK</b>' + esc(T('ok')) + ' &nbsp; ') + '<b>↩</b>' + esc(T('back'));

    if (view === 'home') {
      h += '<div class="home hero fade-in"><div class="kicker">' + esc(T('place')) + '</div>' +
        '<div class="h1">' + esc(C.guest ? T('welcome') : T('welcomeHome')) + '</div>' +
        (C.guest ? '<div class="guest">' + esc(C.guest) + '</div>' : '<div class="guest brandsub">' + esc(T('welcomeSub')) + '</div>') +
        '<div class="langbtn focusable" data-act="lang">' + icon('globe') + '<span>' + esc(T('langName')) + '</span></div></div>';
      h += railsHtml();
      if (C.wifiName) {
        h += '<div class="wifi fade-in"><div class="wt">' + esc(T('wifi')) + '</div><img src="qr/wifi.svg" alt="">' +
          '<div class="wn">' + esc(C.wifiName) + '</div>' +
          (C.showWifiPassword && C.wifiPassword ? '<div class="wp">' + esc(T('password')) + ': ' + esc(C.wifiPassword) + '</div>' : '') +
          '<div class="ws">' + esc(T('wifiScan')) + '</div></div>';
      }
    } else if (view === 'weather') {
      h += head('weather');
      if (weather && weather.daily) {
        h += '<div class="wx fade-in">';
        for (var i = 0; i < 4; i++) {
          var d = new Date(weather.daily.time[i] + 'T12:00:00'), k = wxKind(weather.daily.weather_code[i]);
          h += '<div class="wd' + (i === 0 ? ' today' : '') + '"><div class="wn">' + esc(i === 0 ? T('today') : T('days')[d.getDay()]) + '</div>' +
            '<div class="wdt">' + d.getDate() + ' ' + esc(T('months')[d.getMonth()]) + '</div>' +
            '<svg viewBox="0 0 24 24">' + WX[k] + '</svg>' +
            '<div><span class="wtmp">' + Math.round(weather.daily.temperature_2m_max[i]) + '°</span><span class="wlo">' + Math.round(weather.daily.temperature_2m_min[i]) + '°</span></div>' +
            '<div class="wds">' + esc(WXD[lang][k]) + '</div></div>';
        }
        h += '</div>';
      } else h += '<div class="wx"><div class="wxoff">' + esc(T('weatherOff')) + '</div></div>';
    } else if (view === 'again') {
      var bg = lang === 'bg';
      h += '<div class="again fade-in"><div class="kicker">' + (bg ? 'Благодарим ви' : 'Thank you') + (C.guest ? ', ' + esc(C.guest) : '') + '</div>' +
        '<div class="h1">' + (bg ? 'Елате пак' : 'Come back') + '</div><div class="rule"></div>' +
        '<div class="cards">' +
        '<div class="card"><img src="qr/offers.svg" alt=""><div class="ct">' + (bg ? 'Следващият престой' : 'Your next stay') + '</div>' +
        (C.returnDiscount ? '<div class="cbig">−' + esc(C.returnDiscount) + '</div>' : '') +
        '<div class="cd">' + (bg ? 'Директно на нашия сайт — най-добра цена' : 'Book direct on our website — best price') + '</div></div>' +
        '<div class="card"><img src="qr/review.svg" alt=""><div class="ct">' + (bg ? 'Оставете отзив' : 'Leave a review') + '</div>' +
        '<div class="cd">' + (bg ? 'Две изречения в Google ни помагат много. Благодарим!' : 'Two sentences on Google help us a lot. Thank you!') + '</div></div>' +
        '</div></div>' +
        '<div class="thanks fade-in"><div class="sign">' + esc(C.hostName ? (bg ? 'С обич, ' : 'With love, ') + C.hostName : '') + '</div></div>';
    } else {
      var S = D.sections[view];
      if (!detailOpen) {
        h += head(view);
        h += '<div class="grid fade-in n' + S.items.length + (S.items.length > 8 ? ' many' : '') + (S.items.length > 10 ? ' many6' : '') + (view === 'help' ? ' help' : '') + '">';
        S.items.forEach(function (it, i) {
          var c = it[lang], sub = it.dist ? it.dist + ' ' + T(it.unit) : (c.big || '');
          if (it.kind === 'weather' && weather && weather.current) sub = Math.round(weather.current.temperature_2m) + '°';
          var tim = it.thumb || it.img, tp = tim && !it.tile;
          h += '<div class="gc focusable' + (tp ? ' ph' : ' pg') + (it.kind ? ' k-' + it.kind : '') + (it.tile === 'red' || it.tile === 'warn' ? ' t-' + it.tile : '') + '" data-act="card" data-i="' + i + '">' +
            (tp ? '<div class="gi" style="background-image:url(\'' + tim + '\')"></div>' : '<div class="gp">' + pic(it.ic) + '</div>') +
            '<div class="gs"></div><div class="gic">' + pic(it.ic) + '</div>' + (it.flag ? '<div class="flag">' + (lang === 'bg' ? 'Важно' : 'Important') + '</div>' : '') +
            '<div class="gt">' + esc(c.s || c.t) + (sub ? '<span>' + esc(sub) + '</span>' : '') + '</div></div>';
        });
        h += '</div>';
      } else {
        h += '<div class="detail2" id="detail"></div>';
      }
    }
    v.innerHTML = h;
    if (D.sections[view] && detailOpen) renderDetail();
    focusDefault();
  }
  function head(id) {
    var m = D.menu.filter(function (x) { return x.id === id; })[0], S = D.sections[id];
    var kick = S ? S.kicker[lang] : (lang === 'bg' ? 'Прогноза за Широка лъка' : 'Forecast for Shiroka Laka');
    return '<div class="sec-head fade-in"><div class="kicker">' + esc(kick) + '</div><div class="h2">' + esc(m[lang]) + '</div></div>';
  }
  function renderDetail() {
    var it = D.sections[view].items[sectionIdx], c = it[lang], h = '', kick = D.menu.filter(function (x) { return x.id === view; })[0][lang];
    // ляво: голяма снимка или пиктограма
    if (it.clip) h += '<div class="dbig vid">' + (it.img ? '<div class="vbg" style="background-image:url(\'' + it.img + '\')"></div>' : '') +
      '<video id="clip" src="' + it.clip + '" playsinline preload="auto"></video><div class="vplay" id="vplay"><i></i><b>' + (lang === 'bg' ? 'Натиснете OK' : 'Press OK') + '</b><span>' + (lang === 'bg' ? 'пуснете видеото' : 'to play the video') + '</span></div><div class="vhint" id="vhint">OK · ' + (lang === 'bg' ? 'пусни / спри' : 'play / pause') + '</div></div>';
    else if (it.img) h += '<div class="dbig ph"><div style="background-image:url(\'' + it.img + '\')"></div></div>';
    else h += '<div class="dbig pg' + (it.kind ? ' k-' + it.kind : '') + '">' + pic(it.ic) + '</div>';
    h += '<div class="dtext"><div class="kicker">' + esc(kick) + '</div>';
    if (it.kind === 'contact') {
      h += '<div class="dt">' + esc(c.t) + '</div><div class="bignum">' + esc(C.hostPhone || '—') + '</div>' +
        '<ul class="steps dots"><li>' + (lang === 'bg' ? 'Пишете или звънете по всяко време, ако нещо не работи' : 'Message or call any time if something does not work') + '</li></ul>';
    } else if (it.kind === 'weather') {
      h += '<div class="dt">' + esc(c.t) + '</div>';
      if (weather && weather.daily) {
        h += '<div class="wx2">';
        for (var i = 0; i < 4; i++) {
          var dd = new Date(weather.daily.time[i] + 'T12:00:00'), k = wxKind(weather.daily.weather_code[i]);
          h += '<div class="wr' + (i === 0 ? ' today' : '') + '"><svg viewBox="0 0 24 24">' + WX[k] + '</svg><span class="wn">' + esc(i === 0 ? T('today') : T('days')[dd.getDay()]) + '</span>' +
            '<span class="wtmp">' + Math.round(weather.daily.temperature_2m_max[i]) + '°</span><span class="wlo">' + Math.round(weather.daily.temperature_2m_min[i]) + '°</span><span class="wds">' + esc(WXD[lang][k]) + '</span></div>';
        }
        h += '</div>';
      } else h += '<div class="note">' + esc(T('weatherOff')) + '</div>';
      if (c.note) h += '<div class="note">' + esc(c.note) + '</div>';
    } else if (it.kind === 'emergency') {
      h += '<div class="dt">' + esc(c.t) + '</div><div class="bignum" style="font-size:200px">112</div>' + stepsHtml(c.steps, true);
    } else {
      h += '<div class="dt">' + esc(c.t) + (c.big ? '<span class="big">' + esc(c.big) + '</span>' : '') + '</div>' +
        (it.dist ? '<div class="dist2">' + esc(it.dist) + ' <span>' + esc(T(it.unit)) + '</span></div>' : '') +
        (c.warn ? '<div class="warn">' + esc(c.warn) + '</div>' : '') + stepsHtml(c.steps, !!it.dist) + (c.ask ? '<div class="ask"><div class="ak">' + (lang === 'bg' ? 'Молба към вас' : 'A kind request') + '</div>' + esc(c.ask) + '</div>' : '') + (c.note ? '<div class="note">' + esc(c.note) + '</div>' : '') +
''; 
    }
    h += '</div>';
    var q = it.wifiQr ? ['qr/wifi.svg', lang === 'bg' ? 'Сканирайте за Wi‑Fi' : 'Scan to join Wi‑Fi'] : it.map ? [it.map, T('scanMap')] : (it.video ? [it.video, lang === 'bg' ? 'Видео на телефона' : 'Video on your phone'] : null);
    if (q) h += '<div class="qr2 qrc' + (it.clip ? ' qrv' : '') + (it.wifiQr ? ' qrw' : '') + '"><img src="' + q[0] + '" alt=""><div>' + esc(q[1]) + '</div></div>';
    var dc = 'detail2' + (view === 'help' ? ' help' : ''); var d = $('detail'); d.innerHTML = h; d.className = dc; void d.offsetWidth; d.className = dc + ' fade-in';
    var oldTv = document.querySelector('body > video#clip'); if (oldTv) { oldTv.pause(); oldTv.parentNode.removeChild(oldTv); } var oldVp = document.querySelector('body > #vplay'); if (oldVp) oldVp.parentNode.removeChild(oldVp);
    var v = document.getElementById('clip');
    if (v && document.documentElement.classList.contains('tz')) { /* Samsung: видеото на най-горния слой, иначе се чува, но не се вижда */
      var bx = v.parentNode.getBoundingClientRect(); document.body.appendChild(v);
      v.style.cssText = 'position:fixed;left:' + Math.round(bx.left + (bx.width - 428) / 2) + 'px;top:' + Math.round(bx.top) + 'px;width:428px;height:' + Math.round(bx.height) + 'px;z-index:50;transform:none;background:#000';
    }
    var vp = $('vplay');
    if (v && vp && v.parentNode === document.body) { var vr = v.getBoundingClientRect(); document.body.appendChild(vp); vp.style.cssText = 'position:fixed;left:' + Math.round(vr.left) + 'px;top:' + Math.round(vr.top) + 'px;width:' + Math.round(vr.width) + 'px;height:' + Math.round(vr.height) + 'px;z-index:60'; }
    if (v && vp) { var ui = function () { vp.classList.toggle('on', v.paused || v.ended); }; v.addEventListener('play', ui); v.addEventListener('playing', ui); v.addEventListener('pause', ui); v.addEventListener('ended', ui); ui(); }
    if (v) { v.onended = function () { $('vhint').classList.add('on'); }; var qt = location.search.match(/[?&]vt=([\d.]+)/); if (qt) v.currentTime = +qt[1]; var pr = v.play(); if (pr && pr.catch) pr.catch(function () { $('vhint').classList.add('on'); }); }
  }
  function stepsHtml(a, dots) {
    if (!a || !a.length) return '';
    return '<ul class="steps' + (dots ? ' dots' : '') + '">' + a.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul>';
  }

  /* ---------- фокус и навигация с дистанционното ---------- */
  var cur = null;
  function focusables() {
    return Array.prototype.slice.call(document.querySelectorAll('.focusable')).filter(function (e) { return e.offsetParent !== null; });
  }
  function setFocus(el) {
    if (!el) return;
    if (cur) cur.classList.remove('focus');
    cur = el; el.classList.add('focus');
    if (false) {
      var i = +el.getAttribute('data-i');
      if (i !== sectionIdx) {
        sectionIdx = i;
        document.querySelectorAll('.li').forEach(function (x) { x.classList.toggle('active', x === el); });
        renderDetail();
      }
    }
    if (el.getAttribute('data-act') === 'open') lastMenu = +el.getAttribute('data-i');
    if (view === 'home') scrollRails(el);
  }
  function focusDefault() {
    var f = focusables(), want = null;
    if (view === 'home') want = (lastCard && document.querySelector(lastCard)) || document.querySelector('.row[data-r="0"] .gc');
    else want = document.querySelector('.gc[data-i="' + sectionIdx + '"]');
    if (cur) cur.classList.remove('focus');
    cur = null;
    if (want || f[0]) setFocus(want || f[0]);
  }
  function move(dx, dy) {
    var f = focusables(); if (!cur) return setFocus(f[0]);
    var r = cur.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, best = null, bs = 1e9;
    f.forEach(function (e) {
      if (e === cur) return;
      var q = e.getBoundingClientRect(), x = q.left + q.width / 2 - cx, y = q.top + q.height / 2 - cy;
      var main = dx ? x * dx : y * dy, side = dx ? Math.abs(y) : Math.abs(x);
      if (main <= 2) return;
      var s = main + side * 3;
      if (s < bs) { bs = s; best = e; }
    });
    if (best) setFocus(best);
  }
  function activate(el) {
    if (!el || el.offsetParent === null) return;
    var a = el.getAttribute('data-act');
    if (a === 'open') {
      view = D.menu[+el.getAttribute('data-i')].id; sectionIdx = 0; detailOpen = false;
      // запис в историята — така бутонът „Назад“ на браузъра/дистанционното връща в менюто, а не излиза
      try { history.pushState({ v: view }, '', location.pathname + location.search); } catch (x) { }
      render();
    }
    else if (a === 'view') {
      lastCard = '.gc[data-v="again"]'; view = el.getAttribute('data-v');
      try { history.pushState({ v: view }, '', location.pathname + location.search); } catch (x) { }
      render();
    }
    else if (a === 'app') { launchTvApp(+el.getAttribute('data-k')); }
    else if (a === 'card') {
      if (el.getAttribute('data-s')) { view = el.getAttribute('data-s'); lastCard = '.gc[data-s="' + view + '"][data-i="' + el.getAttribute('data-i') + '"]'; }
      sectionIdx = +el.getAttribute('data-i'); detailOpen = true;
      try { history.pushState({ v: view, d: 1 }, '', location.pathname + location.search); } catch (x) { }
      render();
    }
    else if (a === 'lang') { lang = lang === 'bg' ? 'en' : 'bg'; document.documentElement.lang = lang; renderMenu(); tick(); showNowTemp(); render();
      setFocus(document.querySelector('.langbtn') || document.querySelector('.tile.lang')); $('idleHint').textContent = T('idle'); }
  }
  function back() {
    if (view === 'home') return;
    if (history.state && history.state.v) { history.back(); return; }  // popstate ще върне менюто
    if (detailOpen) { detailOpen = false; render(); return; }
    view = 'home'; render();
  }
  window.addEventListener('popstate', function () {
    if (idleOn) stopIdle();
    var st = history.state;
    if (st && st.v && (D.sections[st.v] || st.v === 'again')) { view = st.v; detailOpen = !!st.d; }
    else { view = 'home'; detailOpen = false; }
    render();
  });

  /* ---------- режим „камина“ ---------- */
  var idleOn = false, idleTimer = null, slideTimer = null, slide = 0, idFlip = false;
  function nextSlide() {
    var a = $(idFlip ? 'idA' : 'idB'), b = $(idFlip ? 'idB' : 'idA');
    a.style.backgroundImage = 'url("' + D.idleImages[slide % D.idleImages.length] + '")';
    a.className = 'bgl on'; b.className = 'bgl'; idFlip = !idFlip; slide++;
  }
  function startIdle() { idleOn = true; $('idle').className = 'on'; nextSlide(); slideTimer = setInterval(nextSlide, 12000); }
  function stopIdle() { idleOn = false; $('idle').className = ''; clearInterval(slideTimer); }
  function poke() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(startIdle, (C.idleMinutes || 3) * 60000);
  }

  /* ---------- бутони ---------- */
  if (/Tizen/i.test(navigator.userAgent)) document.documentElement.classList.add('tz');
  setInterval(function () { var fv = document.querySelector('body > video#clip'); if (fv && (!detailOpen || !document.querySelector('#detail .dbig.vid'))) { fv.pause(); fv.parentNode.removeChild(fv); } var fp = document.querySelector('body > #vplay'); if (fp && (!detailOpen || !document.querySelector('#detail .dbig.vid'))) fp.parentNode.removeChild(fp); }, 300);
  // Tizen: Back = 10009, OK = 13, стрелки = 37–40
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode; poke();
    if (idleOn) { stopIdle(); e.preventDefault(); return; }
    var nav = view === 'home' ? railMove : move;
    if (k === 37) nav(-1, 0);
    else if (k === 39) nav(1, 0);
    else if (k === 38) nav(0, -1);
    else if (k === 40) nav(0, 1);
    else if (k === 13 && document.getElementById('clip') && detailOpen) { var v = document.getElementById('clip'); if (v.paused || v.ended) { if (v.ended) v.currentTime = 0; v.play(); $('vhint').classList.remove('on'); } else { v.pause(); $('vhint').classList.add('on'); } }
    else if (k === 13) activate(cur);
    else if (k === 10009 || k === 27 || k === 8 || k === 461) { if (view !== 'home') back(); }
    else return;
    e.preventDefault();
  });
  // мишка — за преглед на компютър
  document.addEventListener('mousemove', function () { document.body.classList.add('mouse'); poke(); if (idleOn) stopIdle(); });
  document.addEventListener('click', function (e) {
    if (idleOn) { stopIdle(); return; }
    var el = e.target.closest ? e.target.closest('.focusable') : null;
    if (el) { setFocus(el); activate(el); }
  });

  /* ---------- старт ---------- */
  try { if (window.tizen && tizen.tvinputdevice) tizen.tvinputdevice.registerKey('Return'); } catch (x) { }
  var q = location.search.match(/[?&]guest=([^&]+)/); if (q) C.guest = decodeURIComponent(q[1].replace(/\+/g, ' '));
  var ql = location.search.match(/[?&]lang=(bg|en)/); if (ql) lang = ql[1];
  document.documentElement.lang = lang;
  $('idleHint').textContent = T('idle');
  fit(); renderMenu(); tick(); setInterval(tick, 10000);
  render(); loadWeather(); setInterval(loadWeather, 30 * 60000); poke();
  var qv = location.search.match(/[?&]view=(\w+)/); var qi = location.search.match(/[?&]item=(\d+)/); if (qv && (D.sections[qv[1]] || qv[1] === 'weather' || qv[1] === 'again')) { view = qv[1]; if (qi && D.sections[view]) { sectionIdx = Math.min(+qi[1], D.sections[view].items.length - 1); detailOpen = true; } render(); }
  var qr = location.search.match(/[?&]row=(\d+)/), qc = location.search.match(/[?&]col=(\d+)/);  // само за преглед
  if (qr && view === 'home') { var rr = document.querySelectorAll('.row[data-r="' + qr[1] + '"] .gc'); if (rr.length) setFocus(rr[Math.min(qc ? +qc[1] : 0, rr.length - 1)]); }
  var qk = location.search.match(/[?&]keys=([UDLROB]+)/);  // само за проба: натиска клавиши и записва къде е фокусът
  if (qk) { var KC = { U: 38, D: 40, L: 37, R: 39, O: 13, B: 27 }, log = [], ks = qk[1].split(''), ki = 0;
    (function step() { if (ki >= ks.length) { document.body.setAttribute('data-test', log.join(' | ')); return; }
      var ch = ks[ki++], ev = document.createEvent('Event'); ev.initEvent('keydown', true, true); ev.keyCode = KC[ch];
      try { document.dispatchEvent(ev); } catch (er) { log.push('ERR ' + er.message); }
      setTimeout(function () { log.push(ch + ':' + view + (detailOpen ? '*' : '') + ':' + (cur ? (cur.textContent || '').replace(/\s+/g, ' ').slice(0, 24) : '-')); step(); }, 200); })(); }
  if (/[?&]idle=1/.test(location.search)) startIdle();
})();
