/* =========================================================================
   VOCHKI.BY — чат поддержки (виджет на всех страницах)

   Как включить «живой» чат с операторами (как у больших магазинов):
   1) Зарегистрируйтесь бесплатно на tawk.to (или jivo.ru), добавьте сайт.
   2) Скопируйте ссылку скрипта вида
      https://embed.tawk.to/XXXXXXXX/XXXXXXX
      и вставьте её в константу LIVE_CHAT_SRC ниже.
   3) Пока LIVE_CHAT_SRC пуст, работает встроенный чат-заглушка:
      покупатель получает автоответы и кнопку «Отправить в Viber» —
      вопрос оператору приходит в Viber магазина с текстом из чата.
   ========================================================================= */

(function () {
  'use strict';

  var LIVE_CHAT_SRC = ''; // например: 'https://embed.tawk.to/XXXXXXXX/XXXXXXX'

  var PHONE_MTS = '+375333666391';
  var PHONE_VEL = '+375293666391';
  var EMAIL = 'info@vochki.by';
  var VIBER = 'viber://chat?number=%2B375333666391';

  if (LIVE_CHAT_SRC) {
    var s = document.createElement('script');
    s.src = LIVE_CHAT_SRC;
    s.async = true;
    document.body.appendChild(s);
    return;
  }

  var CSS = '' +
    '.vcw *{margin:0;padding:0;box-sizing:border-box;font-family:Manrope,\'Segoe UI\',Arial,sans-serif}' +
    '.vcw-btn{position:fixed;right:22px;bottom:22px;z-index:9990;width:62px;height:62px;border-radius:50%;border:none;cursor:pointer;background:linear-gradient(150deg,#12a368,#0b6a42);box-shadow:0 14px 30px rgba(11,61,42,.4);display:flex;align-items:center;justify-content:center;transition:transform .2s}' +
    '.vcw-btn:hover{transform:scale(1.07)}' +
    '.vcw-btn svg{width:28px;height:28px;stroke:#fff;fill:none;stroke-width:2}' +
    '.vcw-badge{position:absolute;top:-3px;right:-3px;min-width:22px;height:22px;border-radius:11px;background:#ef4444;color:#fff;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #fff}' +
    '.vcw-teaser{position:fixed;right:24px;bottom:96px;z-index:9990;max-width:250px;background:#fff;border:1.5px solid #e2eae5;border-radius:16px 16px 4px 16px;box-shadow:0 18px 40px rgba(11,61,42,.18);padding:13px 16px;font-size:13.5px;line-height:1.5;color:#10241b;font-weight:600;cursor:pointer;animation:vcw-up .3s ease}' +
    '@keyframes vcw-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}' +
    '.vcw-panel{position:fixed;right:22px;bottom:96px;z-index:9991;width:340px;max-width:calc(100vw - 32px);height:460px;max-height:calc(100vh - 130px);background:#fff;border-radius:20px;box-shadow:0 24px 60px rgba(11,61,42,.28);display:none;flex-direction:column;overflow:hidden;border:1.5px solid #e2eae5}' +
    '.vcw-panel.open{display:flex;animation:vcw-up .25s ease}' +
    '.vcw-head{background:linear-gradient(150deg,#0e8a55,#0b3d2a);color:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px}' +
    '.vcw-head img{height:38px;width:auto;background:#fff;border-radius:8px;padding:4px 8px}' +
    '.vcw-head .t{flex:1}.vcw-head .t b{display:block;font-size:14.5px}' +
    '.vcw-head .t small{font-size:11px;opacity:.85;display:flex;align-items:center;gap:6px}' +
    '.vcw-head .t small i{width:7px;height:7px;border-radius:50%;background:#4ade80;display:inline-block}' +
    '.vcw-x{background:none;border:none;color:#fff;font-size:22px;cursor:pointer;line-height:1;opacity:.8}.vcw-x:hover{opacity:1}' +
    '.vcw-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:#f5faf7}' +
    '.vcw-m{max-width:82%;padding:11px 14px;border-radius:14px;font-size:13.5px;line-height:1.55;white-space:pre-line}' +
    '.vcw-m.op{background:#fff;border:1px solid #e2eae5;color:#10241b;border-bottom-left-radius:4px;align-self:flex-start}' +
    '.vcw-m.me{background:#0e8a55;color:#fff;border-bottom-right-radius:4px;align-self:flex-end}' +
    '.vcw-typing{color:#5d6f66;font-style:italic}' +
    '.vcw-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 16px 10px;background:#f5faf7}' +
    '.vcw-chip{border:1.5px solid #bcd9c9;background:#fff;color:#0b6a42;font-size:12px;font-weight:700;border-radius:999px;padding:7px 13px;cursor:pointer;transition:background .2s,color .2s}' +
    '.vcw-chip:hover{background:#0e8a55;border-color:#0e8a55;color:#fff}' +
    '.vcw-acts{display:flex;flex-direction:column;gap:7px;margin-top:8px}' +
    '.vcw-act{display:block;text-align:center;text-decoration:none;background:#0e8a55;color:#fff;font-size:12.5px;font-weight:800;border-radius:10px;padding:10px 12px;transition:background .2s}' +
    '.vcw-act:hover{background:#0b6a42}' +
    '.vcw-act.alt{background:#fff;color:#0b6a42;border:1.5px solid #bcd9c9}' +
    '.vcw-input{display:flex;gap:8px;padding:12px;border-top:1px solid #e2eae5;background:#fff}' +
    '.vcw-input input{flex:1;border:1.5px solid #e2eae5;border-radius:12px;padding:11px 13px;font-size:13.5px;outline:none;color:#10241b}' +
    '.vcw-input input:focus{border-color:#0e8a55}' +
    '.vcw-send{border:none;background:#0e8a55;color:#fff;width:44px;border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .2s}' +
    '.vcw-send:hover{background:#0b6a42}' +
    '.vcw-send svg{width:18px;height:18px;fill:#fff}' +
    '@media(max-width:480px){.vcw-panel{right:12px;bottom:86px}.vcw-btn{right:14px;bottom:14px;width:56px;height:56px}.vcw-teaser{right:14px;bottom:80px}}';

  var style = document.createElement('style');
  style.textContent = CSS;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.className = 'vcw-btn vcw';
  btn.setAttribute('aria-label', 'Открыть чат поддержки');
  btn.innerHTML = '<svg viewBox="0 0 24 24"><path d="M21 12a8 8 0 0 1-8 8H4l2.2-3.2A8 8 0 1 1 21 12z"/></svg>' +
    '<span class="vcw-badge">1</span>';
  document.body.appendChild(btn);

  var teaser = document.createElement('div');
  teaser.className = 'vcw-teaser vcw';
  teaser.textContent = 'Здравствуйте! Помочь подобрать линзы или проверить наличие?';
  document.body.appendChild(teaser);

  var panel = document.createElement('div');
  panel.className = 'vcw-panel vcw';
  panel.innerHTML =
    '<div class="vcw-head">' +
      '<img src="img/logo-vochki.jpg" alt="VOCHKI.BY">' +
      '<div class="t"><b>Поддержка VOCHKI.BY</b><small><i></i>на связи · отвечаем ~5 мин</small></div>' +
      '<button class="vcw-x" aria-label="Закрыть чат">×</button>' +
    '</div>' +
    '<div class="vcw-msgs"></div>' +
    '<div class="vcw-chips"></div>' +
    '<form class="vcw-input"><input type="text" placeholder="Напишите вопрос…" aria-label="Сообщение"><button class="vcw-send" type="submit" aria-label="Отправить"><svg viewBox="0 0 24 24"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg></button></form>';
  document.body.appendChild(panel);

  var msgs = panel.querySelector('.vcw-msgs');
  var chips = panel.querySelector('.vcw-chips');
  var input = panel.querySelector('input');
  var badge = btn.querySelector('.vcw-badge');
  var lastUserText = '';

  function addOp(text) {
    var m = document.createElement('div');
    m.className = 'vcw-m op';
    m.textContent = text;
    msgs.appendChild(m);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function addMe(text) {
    var m = document.createElement('div');
    m.className = 'vcw-m me';
    m.textContent = text;
    msgs.appendChild(m);
    msgs.scrollTop = msgs.scrollHeight;
  }
  function addTyping() {
    var m = document.createElement('div');
    m.className = 'vcw-m op vcw-typing';
    m.textContent = 'Оператор печатает…';
    msgs.appendChild(m);
    msgs.scrollTop = msgs.scrollHeight;
    return m;
  }
  function replyWith(text) {
    var t = addTyping();
    setTimeout(function () { t.remove(); addOp(text); }, 900);
  }
  function addActions() {
    var box = document.createElement('div');
    box.className = 'vcw-acts';
    var draft = encodeURIComponent('Здравствуйте! Вопрос с сайта vochki.by: ' + lastUserText);
    var a1 = document.createElement('a');
    a1.className = 'vcw-act';
    a1.href = VIBER + '&draft=' + draft;
    a1.textContent = 'Отправить вопрос в Viber';
    var a2 = document.createElement('a');
    a2.className = 'vcw-act alt';
    a2.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent('Вопрос с сайта vochki.by') + '&body=' + draft;
    a2.textContent = 'Написать на почту';
    var a3 = document.createElement('a');
    a3.className = 'vcw-act alt';
    a3.href = 'tel:' + PHONE_MTS;
    a3.textContent = 'Позвонить: +375 (33) 366-63-91';
    box.appendChild(a1); box.appendChild(a2); box.appendChild(a3);
    msgs.appendChild(box);
    msgs.scrollTop = msgs.scrollHeight;
  }

  var QA = [
    { q: 'Есть в наличии?', a: 'Наличие зависит от диоптрий и радиуса. Напишите Ваши параметры (Dioptre / BC) в Viber — ответим в течение 5 минут в рабочее время (Пн–Пт 9:00–20:00).' },
    { q: 'Сроки доставки', a: 'По Гродно — в день заказа. В пункты самовывоза (Европочта, Автолайтэкспресс, DPD, Белпочта) — 1–2 дня, в 19 городов. Почтой по РБ — 2–4 дня.' },
    { q: 'Как оплатить?', a: 'Картой VISA / MasterCard онлайн, через «Экспресс Платежи» (ЕРИП) или наличными в пункте самовывоза.' },
    { q: 'Обмен и возврат', a: 'Линзы обмену и возврату не подлежат, кроме брака. Подробности — на странице «Обмен и возврат», а мы поможем не ошибиться с параметрами до заказа.' },
    { q: 'Какие скидки?', a: 'На линзы — при заказе от 4 и 6 шт (например, Air Optix: 18,50 → 18,00 → 17,50 руб). На растворы и капли — скидка 5% при заказе от 4 линз.' }
  ];

  function renderChips() {
    chips.innerHTML = '';
    QA.forEach(function (item) {
      var c = document.createElement('button');
      c.type = 'button';
      c.className = 'vcw-chip';
      c.textContent = item.q;
      c.addEventListener('click', function () {
        addMe(item.q);
        replyWith(item.a);
      });
      chips.appendChild(c);
    });
  }

  function openChat() {
    panel.classList.add('open');
    teaser.style.display = 'none';
    badge.style.display = 'none';
    renderChips();
    input.focus();
  }
  function closeChat() { panel.classList.remove('open'); }

  btn.addEventListener('click', function () {
    if (panel.classList.contains('open')) { closeChat(); } else { openChat(); }
  });
  teaser.addEventListener('click', openChat);
  panel.querySelector('.vcw-x').addEventListener('click', closeChat);

  panel.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    lastUserText = text;
    addMe(text);
    input.value = '';
    setTimeout(function () {
      replyWith('Спасибо! Ваш вопрос принят: «' + text + '».\nСпециалист ответит в рабочее время (Пн–Пт 9:00–20:00). Чтобы получить ответ сразу — отправьте его в Viber или на почту:');
      setTimeout(addActions, 1500);
    }, 300);
  });

  window.addEventListener('vochki:order', function (e) {
    var text = e.detail && e.detail.text;
    if (!text) return;
    lastUserText = text;
    openChat();
    addMe(text);
    setTimeout(function () {
      replyWith('Заказ принят!\nСпециалист проверит наличие по вашим диоптриям и подтвердит сумму. Чтобы оформить прямо сейчас — отправьте заказ в Viber или на почту:');
      setTimeout(addActions, 1600);
    }, 400);
  });

  setTimeout(function () {
    if (!panel.classList.contains('open')) teaser.style.display = 'block';
  }, 2500);
})();
