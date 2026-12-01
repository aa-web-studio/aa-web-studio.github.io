/* ============================================================
   СПИСОК ПРОЕКТОВ ДЛЯ ПОРТФОЛИО
   ------------------------------------------------------------
   Чтобы добавить новый проект — скопируйте любой блок { ... },
   вставьте его в конец списка и поменяйте значения:
     id        — любой уникальный идентификатор
     title     — название проекта
     desc      — краткое описание (1–2 предложения)
     category  — "landing" (лендинг) | "multi" (многостраничный) | "shop" (магазин)
     tags      — список тегов через запятую
     icon      — эмодзи или символ для превью-заглушки
     url       — ссылка на живой сайт (кнопка «Посмотреть сайт вживую»)
   Порядок в списке = порядок на странице. Позже здесь будет
   визуальная админка, которая редактирует этот же список.
   ============================================================ */

var SITE_PROJECTS = [
  {
    id: "project-avto3d",
    title: "MV MOTORS — автосалон с 3D",
    desc: "Автосалон с настоящим живым 3D: 10 машин, каждая крутится пальцем прямо на странице, у машины своя страница с характеристиками и ценой. Обложки карточек — снимки тех же 3D-моделей, выбор машины — выдвижная вкладка.",
    category: "landing",
    price: "от 750 BYN",
    tags: ["3D", "Автосалон", "Вращение машины"],
    icon: "🏎️",
    url: "demo/avto/",
    img: "img/detailing/ceramic.jpg",
  },
  {
    id: "project-steelbuild",
    title: "СТАЛЬМОНТАЖ — строительная фирма",
    desc: "Сайт строительной компании: накручивающиеся счётчики (лет на рынке, объектов, м²), услуги, галерея объектов, этапы работы и форма заявки. Жёсткий индустриальный стиль с жёлтым акцентом.",
    category: "landing",
    price: "от 300 BYN",
    tags: ["Лендинг", "Счётчики", "Заявка"],
    icon: "🏗️",
    url: "demo/steelbuild/",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&q=72&fit=crop",
  },
  {
    id: "project-coffeecup",
    title: "Кофейня с наливающейся кружкой",
    desc: "Демо для кофейни: пока листаешь страницу — кружка наполняется кофе сверху, видно процент. Внизу магазин 24 товара с поиском, категориями, сортировкой и корзиной, заказ уходит в Telegram.",
    category: "shop",
    price: "от 550 BYN",
    tags: ["Кофейня", "Анимация при скролле", "Магазин"],
    icon: "☕",
    url: "demo/coffeecup/",
    img: "img/work-coffee.png",
  },
  {
    id: "project-barbershop",
    title: "Барбершоп OldBoy",
    desc: "Тёмный премиальный лендинг: услуги с ценами онлайн-запись, этапы работы. Стиль «мужская студия» с золотым акцентом.",
    category: "landing",
    price: "от 300 BYN",
    tags: ["Лендинг", "Онлайн-запись", "Тёмный дизайн"],
    icon: "✂️",
    url: "demo/barbershop/",
    img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=800&q=72&fit=crop",
  },
  {
    id: "project-interior",
    title: "Студия ремонта квартир",
    desc: "Светлый деловой сайт из двух страниц: витрина услуг и полный прайс-лист. Акцент на доверие: смета, гарантия, фотоотчёты.",
    category: "multi",
    price: "от 450 BYN",
    tags: ["Многостраничный", "Прайс-лист", "Светлый дизайн"],
    icon: "🏠",
    url: "demo/interior/",
    img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=72&fit=crop",
  },
  {
    id: "project-coffee",
    title: "Магазин обжарщика кофе",
    desc: "Каталог зерна с живыми фильтрами по способу заваривания, ценами и блоками доставки и подписки. Готов под подключение корзины.",
    category: "shop",
    price: "от 650 BYN",
    tags: ["Магазин", "Каталог", "Фильтры"],
    icon: "☕",
    url: "demo/coffee/",
    img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=72&fit=crop",
  },
  {
    id: "project-photo",
    title: "Сайт-визитка фотографа",
    desc: "Минималистичная персональная страница: портфолио, два тарифа съёмки и блок «обо мне». Тёплая тёмная тема с песочным акцентом.",
    category: "multi",
    price: "от 450 BYN",
    tags: ["Визитка", "Портфолио", "Минимализм"],
    icon: "📷",
    url: "demo/photo/",
    img: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=800&q=72&fit=crop",
  },
  {
    id: "project-fitness",
    title: "Лендинг фитнес-тренера",
    desc: "Энергичный тёмный лендинг с программами и ценами, этапами работы и бесплатной консультацией как главным призывом.",
    category: "landing",
    price: "от 300 BYN",
    tags: ["Лендинг", "Персональный бренд", "Цены"],
    icon: "🏋️",
    url: "demo/fitness/",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=72&fit=crop",
  },
  {
    id: "project-exchanger",
    title: "Сайт обменника CoinSwap",
    desc: "Обменник валют и криптовалют: живые курсы USD/EUR/RUB/BYN и крипты с автообновлением, калькулятор, заявки с номером и отслеживанием статуса, админ-панель оператора с управлением комиссиями. Премиальная тема с золотыми акцентами.",
    category: "landing",
    price: "от 500 BYN",
    tags: ["Обменник", "Живые курсы", "Заявки", "Админ-панель"],
    icon: "🪙",
    url: "demo/exchanger/",
    img: "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=800&q=72&fit=crop",
  },
  {
    id: "project-watches",
    title: "Бутик часов Meridian Watch House",
    desc: "Премиальный бутик швейцарских часов с реальными моделями: Rolex Submariner, Cartier Santos, Omega Speedmaster и Seamaster, Patek Nautilus. Рабочая корзина, резерв покупки с отправкой заявки в Telegram, trade-in и аутентификация каждого экземпляра.",
    category: "shop",
    price: "от 650 BYN",
    tags: ["Интернет-магазин", "Корзина", "Люкс", "Часы"],
    icon: "⌚",
    url: "demo/watches/",
    img: "https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&q=72&fit=crop",
  },
  {
    id: "project-jewelry",
    title: "Ювелирный дом AURÉLIA",
    desc: "Премиальный магазин ювелирного дома: коллекции, каталог изделий с ценами и сертификатами, блок мастерской с этапами работы «от эскиза до закрепки» и FAQ. Тёмная тема с шампанским акцентом.",
    category: "shop",
    price: "от 700 BYN",
    tags: ["Интернет-магазин", "Премиум", "Ювелирный"],
    icon: "💍",
    url: "demo/jewelry/",
    img: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=800&q=72&fit=crop",
  },
  {
    id: "project-lounge",
    title: "Ресторан Lumière",
    desc: "Премиальный сайт ресторана авторской кухни: дегустационные сеты с ценами, меню с описаниями, блок шефа, залы и терраса, FAQ и бронирование. Брутальная тёмная тема с латунным акцентом.",
    category: "multi",
    price: "от 450 BYN",
    tags: ["Ресторан", "Дегустация", "Премиум"],
    icon: "🍽️",
    url: "demo/lounge/",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=72&fit=crop",
  },
  {
    id: "project-autos",
    title: "Автосалон Prestige Motors",
    desc: "Сложный интерактив на чистом JS: каталог премиум-авто с живыми фильтрами (марка, кузов, бюджет-слайдер), сортировкой и пересчётом на ходу + онлайн-калькулятор Trade-in с диапазоном оценки.",
    category: "landing",
    price: "от 550 BYN",
    tags: ["Live-фильтры", "Калькулятор", "Премиум"],
    icon: "🏎️",
    url: "demo/autos/",
    img: "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=800&q=72&fit=crop",
  },
  {
    id: "project-school",
    title: "Онлайн-школа Fluently",
    desc: "Образовательный лендинг с интерактивным тестом: 5 вопросов с прогресс-баром, назад/заново, расчёт уровня (A1–C1) и рекомендация тарифа под результат. Программа-аккордеон, тарифы, воркшопы.",
    category: "landing",
    price: "от 450 BYN",
    tags: ["Квиз-тест", "Интерактив", "Образование"],
    icon: "🎓",
    url: "demo/school/",
    img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=72&fit=crop",
  },
  {
    id: "project-dashboard",
    title: "Платформа Nexus Analytics",
    desc: "SaaS-дашборд бизнес-аналитики: KPI-карточки с анимацией, SVG-графики с тултипами, донат источников трафика, живая лента событий, сортировка и поиск по транзакциям, переключение периодов.",
    category: "multi",
    price: "от 1200 BYN",
    tags: ["Дашборд", "SaaS", "Графики", "Живые данные"],
    icon: "📈",
    url: "demo/dashboard/",
    img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=72&fit=crop",
  },
  {
    id: "project-stomatology",
    title: "Стоматология DentaLux",
    desc: "Светлый медицинский сайт из двух страниц: витрина направлений с ценами, отзывы пациентов и полный прайс-лист на отдельной странице. Спокойная клиническая палитра.",
    category: "multi",
    price: "от 450 BYN",
    tags: ["Многостраничный", "Прайс-лист", "Медицина"],
    icon: "🦷",
    url: "demo/stomatology/",
    img: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=800&q=72&fit=crop",
  },
  {
    id: "project-residence",
    title: "Жилой комплекс AURUM Residence",
    desc: "Премиальный сайт ЖК уровня застройщиков топ-класса: интерактивная карта квартир с выбором дома и этажа, статусы (свободна/забронирована/продана), мгновенный расчёт цены за м² и рассрочки с разными взносами и сроками, бронь с номером и отправкой в Telegram, ход строительства с прогрессами. Кинематографичный hero с параллаксом.",
    category: "landing",
    price: "от 300 BYN",
    tags: ["Интерактив", "Карта квартир", "Калькулятор", "Премиум"],
    icon: "🏛️",
    url: "demo/residence/",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=72&fit=crop",
  },  {
    id: "project-vela-nails",
    title: "Студия маникюра Vela",
    desc: "Лёгкая сайт-визитка мастера маникюра: услуги с ценами, преимущества, запись в Telegram. Собирается за день, контент меняется своими силами.",
    category: "landing",
    price: "от 200 BYN",
    tags: ["Визитка", "Запись", "Быстрый старт"],
    icon: "💅",
    url: "demo/vela-nails/",
    img: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=72&fit=crop"
  },
  {
    id: "project-profi-master",
    title: "Мастер на час «ПрофиДом»",
    desc: "Визитка бытового мастера: список услуг с ценами от, три шага вызова и кнопка заявки в мессенджер. Одностраничник без сложной логики.",
    category: "landing",
    price: "от 200 BYN",
    tags: ["Визитка", "Услуги", "Заявка"],
    icon: "🔧",
    url: "demo/profi-master/",
    img: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=72&fit=crop"
  },
  {
    id: "project-bean-brew",
    title: "Промо открытия Bean & Brew",
    desc: "Одностраничная промо-страница к открытию кофейни: живой обратный отсчёт до даты, акция первого гостя и сбор подписчиков в Telegram.",
    category: "landing",
    price: "от 120 BYN",
    tags: ["Промо", "Отсчёт", "Мероприятие"],
    icon: "☕",
    url: "demo/bean-brew/"
  },
  {
    id: "project-math-tutor",
    title: "Онлайн-репетитор по математике",
    desc: "Мини-лендинг репетитора: три формата занятий с ценами, FAQ на аккордеонах и запись на пробный урок. Светлый, аккуратный, без лишнего.",
    category: "landing",
    price: "от 80 BYN",
    tags: ["Мини-лендинг", "FAQ", "Образование"],
    icon: "📐",
    url: "demo/math-tutor/",
    img: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=800&q=72&fit=crop"
  },
  {
    id: "project-fastcut",
    title: "Экспресс-стрижка FastCut",
    desc: "Мини-лендинг быстрого барбершопа: три шага обслуживания и прайс из трёх позиций. Идеален, когда нужен простой сайт за один вечер.",
    category: "landing",
    price: "от 80 BYN",
    tags: ["Мини-лендинг", "Прайс", "Запуск"],
    icon: "💈",
    url: "demo/fastcut/",
    img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?w=800&q=72&fit=crop"
  },
  {
    id: "project-fixes",
    title: "Разовые правки на сайте",
    desc: "Поправить тексты, заменить картинки, поменять цвета или контакты, доработать секцию. Точная цена зависит от объёма, старт — от 30 BYN.",
    category: "service",
    price: "от 30 BYN",
    tags: ["Правки", "Контент", "Быстро"],
    icon: "🛠️"
  },
  {
    id: "project-support",
    title: "Обновление и поддержка сайта",
    desc: "Регулярное обновление контента: новости, цены, фото акций и мелкие доработки по мере роста. Пакеты обсуждаются индивидуально.",
    category: "service",
    price: "от 30 BYN",
    tags: ["Поддержка", "Контент", "Месяц"],
    icon: "🧰"
  },

  {
    id: "project-detailing",
    title: "Детейлинг-студия BlackGlass",
    desc: "Тёмный премиальный лендинг с фотофон-героем: услуги с ценами от класса кузова, этапы работы с толщиномером, гарантия на керамику. Серебристый акцент под тему студии.",
    category: "landing",
    price: "от 300 BYN",
    tags: ["Лендинг", "Детейлинг", "Тёмный дизайн"],
    icon: "🚗",
    url: "demo/detailing/",
    img: "img/detailing/polishing.jpg",
  },
  {
    id: "project-guitars",
    title: "Магазин гитар RiffHall",
    desc: "Магазин с корзиной и карточками товара: 400+ товаров в 19 разделах — гитары, комбики, педали, струны, аксессуары. У каждого товара фото с разных ракурсов и описание, вкладки-страницы, поиск, заказ в Telegram.",
    category: "shop",
    price: "от 550 BYN",
    tags: ["Магазин", "Корзина", "Каталог 400+", "Карточки товара"],
    icon: "🎸",
    url: "demo/guitars/",
    img: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=800&q=72&fit=crop",
  }
];

/* ============================================================
   ЦЕНЫ В ₽ И $ РЯДОМ С BYN
   Всё привязано к доллару. Это ЗАПАСНЫЕ цифры: раз в сутки GitHub Actions
   ходит на belarusbank.by и пишет свежие в js/fx.json (его подхватывает fx.js).
     bynUsd  — долларов за 1 BYN (1 / USD_out Белорусбанка)
     usdRub  — рублей за 1 доллар (100 * USD_out / RUB_out)
   Пример: 300 BYN = $99 ≈ ₽8 200
   ============================================================ */
var FX_BYN = { bynUsd: 0.3289, usdRub: 82.6 };

function _fmt(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
}
/* Полный вариант для карточек портфолио: "от 300 BYN · ≈ ₽7 400 · ≈ $95" */
function priceFull(price) {
  var num = parseFloat(String(price).replace(/[^\d.]/g, ""));
  if (!num) return price || "";
  var usd = Math.round(num * FX_BYN.bynUsd);
  var rub = Math.round((usd * FX_BYN.usdRub) / 100) * 100;
  return price + " · ≈ ₽" + _fmt(rub) + " · ≈ $" + _fmt(usd);
}
/* Короткий вариант для чипов на главной: "от 300 BYN ≈ $95" */
function priceShort(price) {
  var num = parseFloat(String(price).replace(/[^\d.]/g, ""));
  if (!num) return price || "";
  return price + " ≈ $" + _fmt(Math.round(num * FX_BYN.bynUsd));
}
