/* =====================================================================
   ЖЕТІ ТАНДЫР — НАСТРОЙКИ САЙТА
   Всё, что может понадобиться поменять, собрано в этом блоке.
   ===================================================================== */
const CONFIG = {
  // Куда приходят брони, отзывы и жалобы (через сервис formsubmit.co).
  // После первой заявки на эту почту придёт письмо «Activate form» — нажмите кнопку в нём.
  // После активации можно заменить адрес на секретный ключ из письма, чтобы почта не была видна в коде.
  email: "serikbayniyazbek@gmail.com",

  whatsapp: "77011220177",            // только цифры, без +
  phone: "+77011220177",
  instagram: "https://www.instagram.com/jeti_tandir.kz/",
  gisAll: "https://2gis.kz/shymkent/branches/70000001025944561",

  // Ключ API 2ГИС для живого рейтинга и отзывов (получить: dev.2gis.com, раздел Reviews API).
  // Пока ключа нет — на сайте показывается кнопка «Все отзывы в 2ГИС».
  gisKey: "",
  minStars: 5,                         // показываем только отзывы с такой оценкой и выше
  reviewsLimit: 6,
  reviewsRefreshMin: 10,               // как часто обновлять отзывы, минут

  deliveryMin: 3000,
  deliveryFee: 700
};

const CATEGORIES = [
  { id: "all",    ru: "Всё",         kz: "Барлығы" },
  { id: "tandyr", ru: "Из тандыра",  kz: "Тандырдан" },
  { id: "hot",    ru: "Горячее",     kz: "Ыстық тағамдар" },
  { id: "soup",   ru: "Супы",        kz: "Сорпалар" },
  { id: "grill",  ru: "Шашлык",      kz: "Кәуап" },
  { id: "salad",  ru: "Салаты",      kz: "Салаттар" },
  { id: "drink",  ru: "Напитки",     kz: "Сусындар" }
];

// photo: файл в папке img/menu/. Если файла нет — показывается аккуратная заглушка.
const MENU = [
  { id: 1,  cat: "tandyr", photo: "samsa",       price: 650,  hit: true, ru: ["Тандыр-самса", "Слоёное тесто, рубленая говядина, курдюк"], kz: ["Тандыр самса", "Қатпарлы қамыр, туралған сиыр еті, құйрық май"] },
  { id: 2,  cat: "tandyr", photo: "samsa-tykva", price: 600,  ru: ["Самса с тыквой", "Тыква, лук, восточные специи"], kz: ["Асқабақ самса", "Асқабақ, пияз, шығыс дәмдеуіштері"] },
  { id: 3,  cat: "tandyr", photo: "nan",         price: 250,  hit: true, ru: ["Тандырный нан", "Горячий, с кунжутом и чернушкой"], kz: ["Тандыр нан", "Ыстық, күнжіт пен қара дән себілген"] },
  { id: 4,  cat: "tandyr", photo: "tandyr-gosht",price: 4200, ru: ["Тандыр-гошт", "Баранина, томлённая в тандыре, 300 г"], kz: ["Тандыр-гошт", "Тандырда баяу пісірілген қой еті, 300 г"] },
  { id: 5,  cat: "hot",    photo: "plov",        price: 2200, hit: true, ru: ["Плов по-шымкентски", "Девзира, говядина, нут, жёлтая морковь"], kz: ["Шымкентше палау", "Девзира күріші, сиыр еті, ноқат, сары сәбіз"] },
  { id: 6,  cat: "hot",    photo: "lagman",      price: 2000, ru: ["Лагман гуйру", "Лапша ручной тяжки, обжаренная подлива"], kz: ["Гуйру лағман", "Қолмен созылған кеспе, қуырылған тұздық"] },
  { id: 7,  cat: "hot",    photo: "manty",       price: 2300, ru: ["Манты, 5 шт.", "Баранина с луком, на пару"], kz: ["Манты, 5 дана", "Пияз қосылған қой еті, буға пісірілген"] },
  { id: 8,  cat: "hot",    photo: "beshbarmak",  price: 3800, hit: true, ru: ["Бешбармак", "Конина и баранина, тонкое тесто, сорпа"], kz: ["Ет (бешбармақ)", "Жылқы мен қой еті, жұқа қамыр, сорпа"] },
  { id: 9,  cat: "hot",    photo: "kazan-kebab", price: 2600, ru: ["Казан-кебаб", "Баранина с картофелем в казане"], kz: ["Қазан-кәуап", "Қазанда қуырылған қой еті мен картоп"] },
  { id: 10, cat: "soup",   photo: "shurpa",      price: 1700, ru: ["Шурпа", "Наваристый бульон из баранины с овощами"], kz: ["Сорпа", "Көкөніс қосылған қой етінің қою сорпасы"] },
  { id: 11, cat: "soup",   photo: "chuchvara",   price: 1600, ru: ["Чучвара", "Маленькие пельмени в бульоне"], kz: ["Шұшпара", "Сорпадағы кішкентай түйшік"] },
  { id: 12, cat: "grill",  photo: "shashlyk",    price: 1500, hit: true, ru: ["Шашлык из баранины", "Мякоть на углях, 1 шампур"], kz: ["Қой етінен кәуап", "Шоқта пісірілген, 1 шіш"] },
  { id: 13, cat: "grill",  photo: "shashlyk-kur",price: 1300, ru: ["Шашлык из курицы", "Бедро в маринаде, 1 шампур"], kz: ["Тауық кәуабы", "Маринадталған сан еті, 1 шіш"] },
  { id: 14, cat: "grill",  photo: "lyulya",      price: 1400, ru: ["Люля-кебаб", "Рубленая баранина с зеленью"], kz: ["Люля-кәуап", "Шөп қосылған туралған қой еті"] },
  { id: 15, cat: "salad",  photo: "achichuk",    price: 1100, ru: ["Ачичук", "Томаты, лук, острый перец"], kz: ["Ачичук", "Қызанақ, пияз, ащы бұрыш"] },
  { id: 16, cat: "salad",  photo: "salat",       price: 1500, ru: ["Салат «Шымкент»", "Говядина, редька, яйцо, зелень"], kz: ["«Шымкент» салаты", "Сиыр еті, шалғам, жұмыртқа, көк"] },
  { id: 17, cat: "drink",  photo: "chai",        price: 500,  ru: ["Чай", "Зелёный или чёрный, чайник"], kz: ["Шай", "Көк немесе қара, шәйнек"] },
  { id: 18, cat: "drink",  photo: "airan",       price: 450,  ru: ["Айран", "Домашний, 0,5 л"], kz: ["Айран", "Үй айраны, 0,5 л"] },
  { id: 19, cat: "drink",  photo: "kymyz",       price: 900,  ru: ["Кумыс", "Свежий, 0,5 л"], kz: ["Қымыз", "Балғын, 0,5 л"] },
  { id: 20, cat: "drink",  photo: "kompot",      price: 700,  ru: ["Компот", "Из сухофруктов, кувшин 1 л"], kz: ["Компот", "Кептірілген жемістен, 1 л құмыра"] }
];

// Адреса — из 2ГИС, Zoon, Sxodim. gis — id филиала в 2ГИС (для живых отзывов). Часы уточнять.
const BRANCHES = [
  { name: "Еримбетова",         addr: "ул. Еримбетова, 28",                     open: "09:00", close: "22:00" },
  { name: "Тауке хана, 163",    addr: "пр. Тауке хана, 163",                    open: "09:00", close: "22:30" },
  { name: "Тауке хана, 159/1",  addr: "пр. Тауке хана, 159/1",                  gis: "70000001031095376" },
  { name: "Рашидова",           addr: "ул. Рашидова, 26а",                      open: "08:00", close: "23:00", gis: "70000001075019600" },
  { name: "Желтоксан",          addr: "ул. Желтоксан, 61",                      gis: "70000001075185360" },
  { name: "Туркестанская",      addr: "ул. Туркестанская, 6",                   open: "09:00", close: "22:00" },
  { name: "Момышулы",           addr: "пр. Бауыржана Момышулы, 25/6",           open: "09:00", close: "22:00" },
  { name: "Мейримди",           addr: "ул. Мейримди, 15" },
  { name: "Тамерлановское ш.",  addr: "Тамерлановское шоссе, 24/5",             open: "08:00", close: "22:00" },
  { name: "Алматинская трасса", addr: "Алматинская трасса, 13а" }
];

// Фото атмосферы: положите файлы в img/ с такими именами. Отсутствующие просто не покажутся.
const GALLERY = [
  { src: "img/apashka.jpg",   big: true, ru: "Апашка накрывает дастархан", kz: "Әжеміз дастарқан жаюда" },
  { src: "img/tandyr.jpg",    ru: "Самса прямо из тандыра", kz: "Тандырдан жаңа шыққан самса" },
  { src: "img/interior-1.jpg",ru: "Зал", kz: "Зал" },
  { src: "img/interior-2.jpg",ru: "Кабинки", kz: "Кабинкалар" },
  { src: "img/plov.jpg",      ru: "Плов из казана", kz: "Қазаннан палау" },
  { src: "img/interior-3.jpg",ru: "Тапчаны", kz: "Тапшандар" }
];

/* =====================================================================
   ПЕРЕВОДЫ (казахский; русский берётся из HTML)
   ===================================================================== */
const KZ = {
  brand_sub: "шығыс асханасы · Шымкент",
  nav_menu: "Мәзір", nav_reviews: "Пікірлер", nav_branches: "Филиалдар", nav_booking: "Брондау",
  hero_kicker: "Кафе желісі · Шымкентте 13 филиал",
  hero_title: "Тандыр, қазан<br>және жылы дастарқан",
  hero_text: "Тандыр қабырғасынан жаңа шыққан самса мен нан, шоқтағы палау, қолмен созылған лағман. Қонақты үйдегідей күтеміз.",
  cta_book: "Үстел брондау", cta_menu: "Мәзір және жеткізу",
  f1: "қала бойынша филиал", f2b: "Халал", f2: "тек халал өнімдер", f3b: "Тандыр", f3: "күні бойы жаңа нан", f4b: "Жеткізу", f4: "бүкіл Шымкент бойынша",
  menu_kicker: "Мәзір", menu_title: "Мәзір", menu_sub: "Тағамдарды себетке қосып, жеткізуге немесе алып кетуге тапсырыс беріңіз.",
  search_ph: "Тағам іздеу", price_note: "Бағалар шамамен көрсетілген, нақтысын филиал әкімшісінен біліңіз.",
  gal_kicker: "Атмосфера", gal_title: "Әжемнің үйіндегідей",
  rev_kicker: "Пікірлер", rev_title: "Қонақтар не дейді", rev_all: "2ГИС-тегі барлық пікірлер",
  fb_review: "Пікір қалдыру", fb_complaint: "Шағым / ұсыныс",
  l_name: "Аты-жөні", l_phone: "Телефон", l_branch: "Филиал", l_review: "Пікіріңіз", l_complaint: "Не болды? Толығырақ жазыңыз",
  send: "Жіберу", fb_hint: "Хабарламаны желі әкімшілігі алады.",
  br_kicker: "Филиалдар", br_title: "Филиалдар", branch_ph: "Көше немесе аудан", nearest: "2ГИС-те ең жақын филиал",
  bk_kicker: "Үстел брондау", bk_title: "Үстел брондау",
  bk_text: "Отбасылық кешкі ас, туған күн немесе той — өтінім қалдырыңыз, әкімші қоңырау шалып, брондауды растайды.",
  bk1: "Залдар, кабинкалар мен тапшандар", bk2: "Банкет пен тойлар", bk3: "Балаларға арналған орындықтар",
  l_date: "Күні", l_time: "Уақыты", l_guests: "Қонақ", l_zone: "Қайда отырасыз",
  z1: "Жалпы зал", z2: "Жеке кабинка", z3: "Тапшан", z4: "Банкет / той",
  l_comment: "Түсініктеме", bk_send: "Өтінім жіберу",
  footer_note: "Сайттың сынақ нұсқасы. Бағалар мен деректер әкімшілікпен нақтыланады.",
  d_call: "Қоңырау", d_cart: "Себет",
  cart_title: "Тапсырысыңыз", delivery: "Жеткізу", pickup: "Алып кету", address_ph: "Жеткізу мекенжайы",
  total: "Барлығы", checkout: "WhatsApp арқылы рәсімдеу"
};

const MSG = {
  ru: { add: "Добавить", added: "Добавлено в корзину", hit: "Хит", empty: "Корзина пуста — выберите блюда в меню", notfound: "Ничего не найдено",
        route: "Маршрут", call: "Позвонить", open: "открыто", closed: "закрыто", hoursAsk: "часы работы уточняйте",
        nowOpen: n => `Сейчас открыто ${n} ${plural(n, "филиал", "филиала", "филиалов")}`, allClosed: "Сейчас закрыто · откроемся утром",
        delivery: "Доставка", min: "Минимальная сумма доставки", addr: "Укажите адрес доставки", wa: "Открываем WhatsApp…",
        sending: "Отправляем…", fill: "Заполните отмеченные поля", stars: "Поставьте оценку",
        bookOk: "Заявка отправлена! Администратор перезвонит вам.", fbOk: "Спасибо! Сообщение получено.",
        sendErr: "Не удалось отправить. Напишите нам в WhatsApp — кнопка внизу.", activate: "Форма ещё не активирована: проверьте почту администратора.",
        rating: "рейтинг в 2ГИС", reviewsCount: n => `${n} ${plural(n, "оценка", "оценки", "оценок")}`,
        noLive: "Отзывы гостей — в 2ГИС", noLiveText: "Отзывы гостей о каждом филиале «Жеті тандыр» собраны в 2ГИС. Почитайте их или оставьте свой ниже.",
        guest: "Гость", lReview: "Ваш отзыв", lComplaint: "Что случилось? Опишите подробнее", cart: "Корзина" },
  kz: { add: "Қосу", added: "Себетке қосылды", hit: "Хит", empty: "Себет бос — мәзірден тағам таңдаңыз", notfound: "Ештеңе табылмады",
        route: "Бағыт", call: "Қоңырау", open: "ашық", closed: "жабық", hoursAsk: "жұмыс уақытын нақтылаңыз",
        nowOpen: n => `Қазір ${n} филиал ашық`, allClosed: "Қазір жабық · таңертең ашыламыз",
        delivery: "Жеткізу", min: "Жеткізудің ең аз сомасы", addr: "Жеткізу мекенжайын жазыңыз", wa: "WhatsApp ашылуда…",
        sending: "Жіберілуде…", fill: "Белгіленген өрістерді толтырыңыз", stars: "Баға қойыңыз",
        bookOk: "Өтінім жіберілді! Әкімші сізге қоңырау шалады.", fbOk: "Рақмет! Хабарлама қабылданды.",
        sendErr: "Жіберу мүмкін болмады. WhatsApp-қа жазыңыз — батырма төменде.", activate: "Форма әлі белсендірілмеген: әкімші поштасын тексеріңіз.",
        rating: "2ГИС рейтингі", reviewsCount: n => `${n} баға`,
        noLive: "Қонақтар пікірі — 2ГИС-те", noLiveText: "«Жеті тандыр» филиалдары туралы қонақтар пікірі 2ГИС-те жинақталған. Оларды оқыңыз немесе төменде өз пікіріңізді қалдырыңыз.",
        guest: "Қонақ", lReview: "Пікіріңіз", lComplaint: "Не болды? Толығырақ жазыңыз", cart: "Себет" }
};

/* =====================================================================
   ЛОГИКА
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => n.toLocaleString("ru-RU").replace(/ |,/g, " ") + " ₸";
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function plural(n, one, few, many) { const a = n % 10, b = n % 100; return a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many; }
const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
const gisSearch = q => `https://2gis.kz/shymkent/search/${encodeURIComponent(q)}`;

let lang = localStorage.getItem("jt_lang") === "kz" ? "kz" : "ru";
let cat = "all";
let cart = {};
try { cart = JSON.parse(localStorage.getItem("jt_cart") || "{}") || {}; } catch { cart = {}; }
let orderType = "delivery";
let fbType = "review";
let stars = 0;
let liveReviews = null, liveRating = null;
const RU = {}, RU_PH = {};
const m = k => MSG[lang][k];

function toast(text, ms = 2400) {
  const el = $("#toast"); el.textContent = text; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), ms);
}

/* ---------- Язык ---------- */
function applyLang() {
  document.documentElement.lang = lang === "kz" ? "kk" : "ru";
  $$("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (!(k in RU)) RU[k] = el.innerHTML;
    el.innerHTML = lang === "kz" && KZ[k] ? KZ[k] : RU[k];
  });
  $$("[data-i18n-ph]").forEach(el => {
    const k = el.dataset.i18nPh;
    if (!(k in RU_PH)) RU_PH[k] = el.placeholder;
    el.placeholder = lang === "kz" && KZ[k] ? KZ[k] : RU_PH[k];
  });
  $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  renderTabs(); renderMenu(); renderGalleryCaptions(); renderBranches(); renderCart(); renderStatus(); renderReviews(); setFbType(fbType);
}
$$(".lang button").forEach(b => b.onclick = () => {
  if (b.dataset.lang === lang) return;
  lang = b.dataset.lang; localStorage.setItem("jt_lang", lang); applyLang();
});

/* ---------- Шапка ---------- */
const header = $("#header");
const onScroll = () => header.classList.toggle("solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#burger").onclick = () => document.body.classList.toggle("nav-open");
$$("#nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

/* ---------- Ссылки WhatsApp / Instagram / телефон / 2ГИС ---------- */
$$("[data-wa]").forEach(a => a.href = waUrl("Сәлеметсіз бе! Пишу с сайта «Жеті тандыр»."));
$$("[data-ig]").forEach(a => a.href = CONFIG.instagram);
$$("[data-tel]").forEach(a => a.href = "tel:" + CONFIG.phone);
$("#allReviews").href = CONFIG.gisAll;
function openNearest() {
  const fallback = () => window.open(gisSearch("Жеті тандыр"), "_blank");
  if (!navigator.geolocation) return fallback();
  const w = window.open("about:blank", "_blank");  // открываем сразу, чтобы браузер не заблокировал окно
  navigator.geolocation.getCurrentPosition(
    p => { const u = `${gisSearch("Жеті тандыр")}?m=${p.coords.longitude.toFixed(5)},${p.coords.latitude.toFixed(5)}/15`; w ? (w.location = u) : (location.href = u); },
    () => { w ? (w.location = gisSearch("Жеті тандыр")) : fallback(); },
    { timeout: 8000, maximumAge: 300000 });
}
$$("[data-nearest]").forEach(b => b.addEventListener("click", openNearest));

/* ---------- Меню ---------- */
function renderTabs() {
  $("#tabs").innerHTML = CATEGORIES.map(c => `<button class="chip ${c.id === cat ? "on" : ""}" data-cat="${c.id}">${c[lang]}</button>`).join("");
}
$("#tabs").addEventListener("click", e => {
  const b = e.target.closest(".chip"); if (!b) return;
  cat = b.dataset.cat; renderTabs(); renderMenu();
});
$("#search").addEventListener("input", renderMenu);

function dishCard(d) {
  const [name, desc] = d[lang];
  const n = cart[d.id] || 0;
  return `<article class="dish">
    <div class="dish-photo">
      ${d.hit ? `<span class="dish-tag">${m("hit")}</span>` : ""}
      <img src="img/menu/${d.photo}.jpg" alt="${esc(name)}" loading="lazy" onerror="this.remove()">
      <div class="ph" aria-hidden="true">${esc(name[0])}</div>
    </div>
    <div class="dish-body">
      <h3>${esc(name)}</h3><p>${esc(desc)}</p>
      <div class="dish-foot">
        <span class="price">${fmt(d.price)}</span>
        ${n ? `<div class="qty"><button data-dec="${d.id}" aria-label="−">−</button><b>${n}</b><button data-inc="${d.id}" aria-label="+">+</button></div>`
            : `<button class="add" data-inc="${d.id}">${m("add")}</button>`}
      </div>
    </div></article>`;
}
function renderMenu() {
  const q = $("#search").value.trim().toLowerCase();
  const list = MENU.filter(d => (cat === "all" || d.cat === cat) && (!q || (d.ru.join(" ") + " " + d.kz.join(" ")).toLowerCase().includes(q)));
  $("#menuGrid").innerHTML = list.length ? list.map(dishCard).join("") : `<p class="empty">${m("notfound")}</p>`;
}
// Заглушка видна, только пока фото не загрузилось
document.addEventListener("load", e => { if (e.target.matches?.(".dish-photo img")) e.target.nextElementSibling?.remove(); }, true);

/* ---------- Корзина ---------- */
function setQty(id, d) {
  const before = cart[id] || 0, n = Math.max(0, before + d);
  n ? (cart[id] = n) : delete cart[id];
  localStorage.setItem("jt_cart", JSON.stringify(cart));
  if (d > 0 && !before) toast(m("added"), 1400);
  const b = $("#cartCount"); b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
  renderMenu(); renderCart();
}
document.addEventListener("click", e => {
  const i = e.target.closest("[data-inc]"), d = e.target.closest("[data-dec]");
  if (i) setQty(+i.dataset.inc, 1);
  if (d) setQty(+d.dataset.dec, -1);
});
const cartLines = () => Object.entries(cart).map(([id, n]) => ({ d: MENU.find(x => x.id == id), n })).filter(x => x.d);
const cartSum = () => cartLines().reduce((s, { d, n }) => s + d.price * n, 0);

function renderCart() {
  const lines = cartLines(), count = lines.reduce((s, x) => s + x.n, 0), sum = cartSum();
  const fee = orderType === "delivery" && count ? CONFIG.deliveryFee : 0;
  const badge = $("#cartCount"); badge.textContent = count; badge.hidden = !count;
  $("#dockTotal").textContent = count ? fmt(sum) : m("cart");
  $("#cartItems").innerHTML = lines.length
    ? lines.map(({ d, n }) => `<div class="line"><div class="nm">${esc(d[lang][0])}<small>${fmt(d.price)} × ${n}</small></div>
        <div class="qty"><button data-dec="${d.id}">−</button><b>${n}</b><button data-inc="${d.id}">+</button></div></div>`).join("")
      + (fee ? `<div class="line"><div class="nm">${m("delivery")}</div><b>${fmt(fee)}</b></div>` : "")
    : `<p class="empty">${m("empty")}</p>`;
  $("#cartTotal").textContent = fmt(sum + fee);
  $("#address").hidden = orderType !== "delivery";
}
const openCart = () => { document.body.classList.add("cart-open"); $("#drawer").setAttribute("aria-hidden", "false"); };
const closeCart = () => { document.body.classList.remove("cart-open"); $("#drawer").setAttribute("aria-hidden", "true"); };
$$(".cart-trigger").forEach(b => b.onclick = openCart);
$("#cartClose").onclick = closeCart; $("#scrim").onclick = closeCart;
addEventListener("keydown", e => e.key === "Escape" && closeCart());
$("#orderType").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  orderType = b.dataset.v; $$("#orderType button").forEach(x => x.classList.toggle("on", x === b)); renderCart();
});
$("#checkout").onclick = () => {
  const lines = cartLines(); if (!lines.length) return toast(m("empty"));
  const sum = cartSum(), addr = $("#address").value.trim();
  if (orderType === "delivery") {
    if (sum < CONFIG.deliveryMin) return toast(`${m("min")}: ${fmt(CONFIG.deliveryMin)}`);
    if (!addr) { $("#address").focus(); return toast(m("addr")); }
  }
  const fee = orderType === "delivery" ? CONFIG.deliveryFee : 0;
  const text = ["Сәлеметсіз бе! Заказ с сайта:", "",
    ...lines.map(({ d, n }) => `• ${d.ru[0]} × ${n} = ${fmt(d.price * n)}`), "",
    orderType === "delivery" ? `Доставка (${fmt(fee)}), адрес: ${addr}` : "Самовывоз",
    `Филиал: ${$("#cartBranch").value}`, `Итого: ${fmt(sum + fee)}`].join("\n");
  toast(m("wa")); window.open(waUrl(text), "_blank");
};

/* ---------- Галерея ---------- */
function renderGallery() {
  const grid = $("#galleryGrid"); let ok = 0;
  grid.innerHTML = GALLERY.map((g, i) => `<figure class="${g.big ? "big" : ""}" data-g="${i}" hidden><img src="${g.src}" alt="" loading="lazy"><figcaption></figcaption></figure>`).join("");
  $$("figure", grid).forEach(f => {
    const img = $("img", f);
    img.onload = () => { f.hidden = false; ok++; $("#gallery").hidden = false; };
    img.onerror = () => f.remove();
  });
  $("#gallery").hidden = true;   // секция появится, как только загрузится хотя бы одно фото
  renderGalleryCaptions();
}
function renderGalleryCaptions() {
  $$("#galleryGrid figure").forEach(f => { const g = GALLERY[f.dataset.g]; $("figcaption", f).textContent = g[lang]; $("img", f).alt = g[lang]; });
}

/* ---------- Филиалы ---------- */
const toMin = s => { const [h, mm] = s.split(":").map(Number); return h * 60 + mm; };
const isOpen = b => { if (!b.open) return null; const d = new Date(), t = d.getHours() * 60 + d.getMinutes(); return t >= toMin(b.open) && t < toMin(b.close); };
const branchLink = b => b.gis ? `https://2gis.kz/shymkent/firm/${b.gis}` : gisSearch("Жеті тандыр " + b.addr);

function renderBranches() {
  const q = ($("#branchSearch").value || "").trim().toLowerCase();
  const list = BRANCHES.filter(b => !q || (b.name + " " + b.addr).toLowerCase().includes(q));
  $("#branchList").innerHTML = list.length ? list.map(b => {
    const o = isOpen(b);
    const hours = b.open ? `${b.open}–${b.close} · <b style="color:${o ? "var(--ok)" : "var(--warn)"}">${o ? m("open") : m("closed")}</b>` : m("hoursAsk");
    return `<div class="branch"><h3>${esc(b.name)}</h3><div class="addr">${esc(b.addr)}</div><div class="hours">${hours}</div>
      <div class="acts"><a class="go" href="${branchLink(b)}" target="_blank" rel="noopener">${m("route")}</a><a href="tel:${CONFIG.phone}">${m("call")}</a></div></div>`;
  }).join("") : `<p class="empty">${m("notfound")}</p>`;
  const opts = BRANCHES.map(b => `<option value="${esc(b.addr)}">${esc(b.addr)}</option>`).join("");
  $$(".branch-select").forEach(s => { const v = s.value; s.innerHTML = opts; if (v) s.value = v; });
}
$("#branchSearch").addEventListener("input", renderBranches);
function renderStatus() {
  const n = BRANCHES.filter(b => isOpen(b)).length, el = $("#openStatus");
  el.classList.toggle("closed", !n);
  el.innerHTML = `<i></i>${n ? m("nowOpen")(n) : m("allClosed")}`;
}

/* ---------- Отправка писем (formsubmit.co) ---------- */
async function sendMail(subject, fields) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.email)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...fields })
  });
  const j = await res.json().catch(() => ({}));
  if (String(j.success) !== "true") { const e = new Error(j.message || "send failed"); e.activation = /activat/i.test(j.message || ""); throw e; }
}
function validate(form) {
  let ok = true;
  $$("[required]", form).forEach(el => { const bad = !el.value.trim(); el.classList.toggle("invalid", bad); if (bad) ok = false; });
  if (!ok) toast(m("fill"));
  return ok;
}
async function submitWith(btn, job, okText) {
  const label = btn.innerHTML; btn.disabled = true; btn.textContent = m("sending");
  try { await job(); toast(okText, 4000); return true; }
  catch (e) { toast(e.activation ? m("activate") : m("sendErr"), 5000); return false; }
  finally { btn.disabled = false; btn.innerHTML = label; }
}

/* ---------- Бронь ---------- */
const bForm = $("#bookingForm");
bForm.date.min = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
bForm.date.value = bForm.date.min;
bForm.addEventListener("submit", async e => {
  e.preventDefault(); if (!validate(bForm)) return;
  const f = Object.fromEntries(new FormData(bForm));
  const ok = await submitWith($("button[type=submit]", bForm), () => sendMail(`Бронь стола: ${f.date} ${f.time}, ${f.guests} гост. — ${f.branch}`, {
    "Тип": "Бронь стола", "Имя": f.name, "Телефон": f.phone, "Дата": f.date, "Время": f.time,
    "Гостей": f.guests, "Филиал": f.branch, "Где сесть": f.zone, "Комментарий": f.comment || "—", "Язык сайта": lang.toUpperCase()
  }), m("bookOk"));
  if (ok) { bForm.reset(); bForm.date.value = bForm.date.min; }
});

/* ---------- Отзыв / жалоба ---------- */
const fbForm = $("#feedbackForm");
function setFbType(t) {
  fbType = t;
  $$("#fbTabs button").forEach(b => b.classList.toggle("on", b.dataset.fb === t));
  $("#stars").hidden = t !== "review";
  $("#fbTextLabel").textContent = t === "review" ? m("lReview") : m("lComplaint");
  const phone = $("[data-fb-only]", fbForm).closest("label"); phone.hidden = t !== "complaint";
}
$("#fbTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setFbType(b.dataset.fb); });
function paintStars() { $$("#stars button").forEach(b => b.classList.toggle("on", +b.dataset.v <= stars)); }
$("#stars").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { stars = +b.dataset.v; paintStars(); } });
fbForm.addEventListener("submit", async e => {
  e.preventDefault(); if (!validate(fbForm)) return;
  if (fbType === "review" && !stars) return toast(m("stars"));
  const f = Object.fromEntries(new FormData(fbForm));
  const isRev = fbType === "review";
  const ok = await submitWith($("button[type=submit]", fbForm), () => sendMail(
    isRev ? `Отзыв ${"★".repeat(stars)} — ${f.branch}` : `ЖАЛОБА — ${f.branch}`, {
      "Тип": isRev ? "Отзыв" : "Жалоба / предложение", "Имя": f.name,
      ...(isRev ? { "Оценка": `${stars} из 5` } : { "Телефон": f.phone || "—" }),
      "Филиал": f.branch, "Сообщение": f.message, "Язык сайта": lang.toUpperCase()
    }), m("fbOk"));
  if (ok) { fbForm.reset(); stars = 0; paintStars(); }
});

/* ---------- Живой рейтинг и отзывы из 2ГИС ---------- */
async function loadGis() {
  const ids = BRANCHES.map(b => b.gis).filter(Boolean);
  if (!CONFIG.gisKey || !ids.length) return;
  const all = []; let wSum = 0, cnt = 0;
  await Promise.all(ids.map(async id => {
    try {
      const u = `https://public-api.reviews.2gis.com/2.0/branches/${id}/reviews?limit=50&sort_by=date_created&fields=meta.branch_rating,meta.branch_reviews_count&locale=ru_KZ&key=${CONFIG.gisKey}`;
      const j = await (await fetch(u)).json();
      const r = Number(j.meta?.branch_rating), c = Number(j.meta?.branch_reviews_count || 0);
      if (r && c) { wSum += r * c; cnt += c; }
      (j.reviews || []).forEach(x => all.push({ rating: x.rating, text: x.text, name: x.user?.name, date: x.date_created }));
    } catch { /* филиал пропускаем */ }
  }));
  if (cnt) liveRating = { value: wSum / cnt, count: cnt };
  liveReviews = all
    .filter(x => x.rating >= CONFIG.minStars && x.text && x.text.trim().length >= 40)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, CONFIG.reviewsLimit);
  renderReviews();
}
const starStr = v => "★★★★★".slice(0, Math.round(v)) + "☆☆☆☆☆".slice(0, 5 - Math.round(v));
function renderReviews() {
  const big = $("#ratingBig"), chip = $("#heroRating");
  if (liveRating) {
    const v = liveRating.value.toFixed(1);
    big.hidden = chip.hidden = false;
    big.innerHTML = `<b>${v}</b><div><span class="st">${starStr(liveRating.value)}</span><small>${m("rating")} · ${m("reviewsCount")(liveRating.count)}</small></div>`;
    chip.innerHTML = `<b>★ ${v}</b> ${m("rating")}`;
  }
  const list = $("#reviewList");
  if (liveReviews && liveReviews.length) {
    list.innerHTML = liveReviews.map(r => `<article class="review"><span class="st">${starStr(r.rating)}</span><p>${esc(r.text)}</p>
      <footer><b>${esc(r.name || m("guest"))}</b><span>${r.date ? new Date(r.date).toLocaleDateString(lang === "kz" ? "kk-KZ" : "ru-RU") : ""}</span> · 2ГИС</footer></article>`).join("");
  } else {
    list.innerHTML = `<div class="reviews-empty"><b>${m("noLive")}</b>${m("noLiveText")}</div>`;
  }
}

/* ---------- Старт ---------- */
renderGallery();
applyLang();
loadGis();
setInterval(renderStatus, 60_000);
if (CONFIG.gisKey) setInterval(loadGis, CONFIG.reviewsRefreshMin * 60_000);
