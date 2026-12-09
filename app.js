/* ============================================================
   Жеті тандыр — данные сайта.
   Цены, телефон и часы работы легко поменять здесь.
   ============================================================ */
const CONFIG = {
  whatsapp: "77011220177",          // номер для заказов и брони (только цифры)
  phone: "+7 701 122 01 77",
  deliveryMin: 3000,                // минимальная сумма доставки, ₸
  deliveryFee: 700                  // стоимость доставки, ₸
};

const CATEGORIES = [
  { id: "all",    ru: "Все",            kz: "Барлығы" },
  { id: "tandyr", ru: "Из тандыра",     kz: "Тандырдан" },
  { id: "hot",    ru: "Горячее",        kz: "Ыстық тағамдар" },
  { id: "soup",   ru: "Супы",           kz: "Сорпалар" },
  { id: "grill",  ru: "Шашлык",         kz: "Кәуап" },
  { id: "salad",  ru: "Салаты",         kz: "Салаттар" },
  { id: "drink",  ru: "Напитки",        kz: "Сусындар" }
];

const MENU = [
  { id: 1,  cat: "tandyr", e: "🥟", price: 650,  hit: true,  ru: ["Тандыр-самса с мясом", "Слоёное тесто, рубленая говядина, курдюк, лук"], kz: ["Етті тандыр самса", "Қатпарлы қамыр, туралған сиыр еті, құйрық май"] },
  { id: 2,  cat: "tandyr", e: "🥟", price: 600,              ru: ["Самса с тыквой", "Сезонная: тыква, лук, специи"], kz: ["Асқабақты самса", "Маусымдық: асқабақ, пияз, дәмдеуіш"] },
  { id: 3,  cat: "tandyr", e: "🫓", price: 250,  hit: true,  ru: ["Лепёшка тандырная", "Горячая, с кунжутом и чернушкой"], kz: ["Тандыр нан", "Ыстық, күнжіт себілген"] },
  { id: 4,  cat: "tandyr", e: "🍖", price: 4200,             ru: ["Тандыр-гошт", "Баранина, томлённая в тандыре 4 часа (300 г)"], kz: ["Тандыр-гошт", "Тандырда 4 сағат пісірілген қой еті (300 г)"] },
  { id: 5,  cat: "hot",    e: "🍚", price: 2200, hit: true,  ru: ["Плов по-шымкентски", "Девзира, говядина, нут, жёлтая морковь"], kz: ["Шымкентше палау", "Девзира күріші, сиыр еті, ноқат, сары сәбіз"] },
  { id: 6,  cat: "hot",    e: "🍜", price: 2000,             ru: ["Лагман гуйру", "Лапша ручной тяжки, обжаренная подлива"], kz: ["Гуйру лағман", "Қолдан созылған кеспе, қуырылған тұздық"] },
  { id: 7,  cat: "hot",    e: "🥟", price: 2300,             ru: ["Манты (5 шт.)", "Баранина с луком, на пару, со сметаной"], kz: ["Манты (5 дана)", "Пияз қосылған қой еті, қаймақпен"] },
  { id: 8,  cat: "hot",    e: "🍲", price: 3800, hit: true,  ru: ["Бешбармак", "Конина и баранина, тонкое тесто, сорпа"], kz: ["Ет (бешбармақ)", "Жылқы және қой еті, жұқа қамыр, сорпа"] },
  { id: 9,  cat: "hot",    e: "🥘", price: 2600,             ru: ["Казан-кебаб", "Баранина с картофелем в казане"], kz: ["Қазан-кәуап", "Қазанда қуырылған қой еті мен картоп"] },
  { id: 10, cat: "soup",   e: "🍵", price: 1700,             ru: ["Шурпа", "Наваристый бульон из баранины с овощами"], kz: ["Сорпа", "Көкөніс қосылған қой етінің сорпасы"] },
  { id: 11, cat: "soup",   e: "🥣", price: 1600,             ru: ["Чучвара", "Маленькие пельмени в бульоне"], kz: ["Шұшпара", "Сорпадағы кішкентай тұшпара"] },
  { id: 12, cat: "grill",  e: "🍢", price: 1500, hit: true,  ru: ["Шашлык из баранины", "Мякоть на углях, 1 шампур"], kz: ["Қой етінен кәуап", "Шоқта пісірілген, 1 шіш"] },
  { id: 13, cat: "grill",  e: "🍢", price: 1300,             ru: ["Шашлык из курицы", "Бедро в маринаде, 1 шампур"], kz: ["Тауық кәуабы", "Маринадталған сан еті, 1 шіш"] },
  { id: 14, cat: "grill",  e: "🍢", price: 1400,             ru: ["Люля-кебаб", "Рубленая баранина с зеленью"], kz: ["Люля-кәуап", "Шөп қосылған туралған қой еті"] },
  { id: 15, cat: "salad",  e: "🥗", price: 1100,             ru: ["Ачичук", "Томаты, лук, острый перец"], kz: ["Ачичук", "Қызанақ, пияз, ащы бұрыш"] },
  { id: 16, cat: "salad",  e: "🥗", price: 1500,             ru: ["Салат «Шымкент»", "Говядина, редька, яйцо, зелень"], kz: ["«Шымкент» салаты", "Сиыр еті, шалғам, жұмыртқа"] },
  { id: 17, cat: "drink",  e: "🫖", price: 500,              ru: ["Чай зелёный / чёрный", "Чайник 0,8 л"], kz: ["Көк / қара шай", "Шәйнек 0,8 л"] },
  { id: 18, cat: "drink",  e: "🥛", price: 450,              ru: ["Айран", "Домашний, 0,5 л"], kz: ["Айран", "Үй айраны, 0,5 л"] },
  { id: 19, cat: "drink",  e: "🍶", price: 900,              ru: ["Кумыс", "Свежий, 0,5 л"], kz: ["Қымыз", "Балғын, 0,5 л"] },
  { id: 20, cat: "drink",  e: "🧃", price: 700,              ru: ["Компот из сухофруктов", "Кувшин 1 л"], kz: ["Кептірілген жеміс компоты", "Құмыра 1 л"] }
];

// Адреса взяты из открытых справочников (2ГИС, Zoon, Sxodim). Часы — уточнять.
const BRANCHES = [
  { name: "Еримбетова",        addr: "ул. Еримбетова, 28",                     open: "09:00", close: "22:00" },
  { name: "Тауке хана",        addr: "пр. Тауке хана, 163",                    open: "09:00", close: "22:30" },
  { name: "Рашидова",          addr: "ул. Рашидова, 26а",                      open: "08:00", close: "23:00" },
  { name: "Туркестанская",     addr: "ул. Туркестанская, 6 (1 этаж)",          open: "09:00", close: "22:00" },
  { name: "Момышулы",          addr: "пр. Бауыржана Момышулы, 25/6",           open: "09:00", close: "22:00" },
  { name: "Мейримди",          addr: "ул. Мейримди, 15",                       open: "09:00", close: "22:00" },
  { name: "Тамерлановское ш.", addr: "Тамерлановское шоссе, 24/5, мкр Коргасын-2", open: "08:00", close: "22:00" },
  { name: "Алматинская трасса",addr: "Алматинская трасса, 13а",                open: "08:00", close: "23:00" }
];

/* ============================================================
   Переводы интерфейса
   ============================================================ */
const I18N = {
  kz: {
    nav_menu: "Мәзір", nav_branches: "Филиалдар", nav_booking: "Брондау", nav_about: "Біз туралы",
    hero_eyebrow: "Ұлттық тағамдар · национальная кухня",
    hero_title: "Тандырдан ыстық —<br>апамның үйіндегідей",
    hero_lead: "Саз пештен шыққан самса мен нан, қазандағы палау, қолдан созылған лағман. Шымкенттің отбасылық кафе желісі.",
    hero_cta_menu: "Мәзірді көру", hero_cta_book: "Үстел брондау",
    perk1: "қала бойынша филиал", perk2: "күн сайын ашықпыз", perk3: "тек халал өнімдер", perk4: "жеткізу және алып кету",
    menu_title: "Мәзір", menu_note: "Тағамдарды себетке қосыңыз — тапсырыс WhatsApp-қа жіберіледі.",
    search_ph: "Тағам іздеу…",
    branches_title: "Біздің филиалдар", branches_note: "2ГИС-те ашу үшін «Бағыт» батырмасын басыңыз.",
    branch_ph: "Көше немесе аудан…", nearest: "📍 Маған жақыны",
    booking_title: "Үстел брондау", booking_note: "Той, туған күн немесе отбасылық кешкі ас — өтінім қалдырыңыз, әкімші WhatsApp арқылы растайды.",
    bk1: "Бөлек залдар мен тапшандар", bk2: "80 қонаққа дейін банкет", bk3: "Балалар мәзірі мен орындықтары",
    f_name: "Аты-жөні", f_phone: "Телефон", f_date: "Күні", f_time: "Уақыты", f_guests: "Қонақ саны", f_branch: "Филиал",
    f_comment: "Түсініктеме", f_submit: "WhatsApp-қа жіберу",
    about_title: "Неге «Жеті тандыр»",
    about_p: "«Жеті» — жеті тандыр, олар таңнан кешке дейін самса мен нан пісіреді. Біз Оңтүстік Қазақстандағыдай дайындаймыз: шоқта, қазанда және саз пеште, жаңа ет пен ұннан, жартылай фабрикатсыз.",
    st1: "Қамырды күн сайын таңертең илейміз", st2: "Самса тандыр қабырғасында піседі", st3: "Ыстықтай — оттан бірден ұсынамыз",
    footer_note: "Сайттағы бағалар мен мәзір шамамен берілген — әкімшіден нақтылаңыз.",
    call: "Қоңырау", cart_title: "Сіздің тапсырысыңыз", delivery: "Жеткізу", pickup: "Алып кету",
    address_ph: "Жеткізу мекенжайы", total: "Барлығы", checkout: "WhatsApp арқылы рәсімдеу", clear: "Себетті тазалау",
    // динамические
    _add: "Себетке қосылды", _empty: "Себет бос. Мәзірден бірдеңе таңдаңыз 🙂", _notfound: "Ештеңе табылмады",
    _hit: "Хит", _route: "Бағыт", _call: "Қоңырау", _openNow: "Қазір ашық", _closed: "Жабық", _until: "дейін", _from: "бастап",
    _branchesOpen: "филиал қазір ашық", _allClosed: "Барлық филиал жабық · ертең 08:00-ден", _delivery: "Жеткізу",
    _min: "Жеткізу үшін ең аз сома", _chooseBranch: "Филиалды таңдаңыз", _addrNeed: "Мекенжайды жазыңыз", _sent: "WhatsApp ашылуда…"
  },
  ru: {
    _add: "Добавлено в корзину", _empty: "Корзина пуста. Выберите что-нибудь в меню 🙂", _notfound: "Ничего не найдено",
    _hit: "Хит", _route: "Маршрут", _call: "Позвонить", _openNow: "Открыто", _closed: "Закрыто", _until: "до", _from: "с",
    _branchesOpen: "филиалов открыто сейчас", _allClosed: "Все филиалы закрыты · завтра с 08:00", _delivery: "Доставка",
    _min: "Минимальная сумма доставки", _chooseBranch: "Выберите филиал", _addrNeed: "Укажите адрес доставки", _sent: "Открываем WhatsApp…"
  }
};

/* ============================================================
   Логика
   ============================================================ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const fmt = n => n.toLocaleString("ru-RU").replace(/,/g, " ") + " ₸";

let lang = localStorage.getItem("jt_lang") || "ru";
let activeCat = "all";
let cart = JSON.parse(localStorage.getItem("jt_cart") || "{}");
let orderType = "delivery";
const ruDefaults = {};

const t = key => (I18N[lang] && I18N[lang][key]) || ruDefaults[key] || I18N.ru[key] || key;
const dishText = d => d[lang] || d.ru;
const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("show"), 1800);
}

/* ---------- Язык ---------- */
function applyLang() {
  document.documentElement.lang = lang === "kz" ? "kk" : "ru";
  $$("[data-i18n]").forEach(el => {
    const k = el.dataset.i18n;
    if (!(k in ruDefaults)) ruDefaults[k] = el.innerHTML;
    el.innerHTML = lang === "kz" ? (I18N.kz[k] || ruDefaults[k]) : ruDefaults[k];
  });
  $$("[data-i18n-ph]").forEach(el => {
    const k = el.dataset.i18nPh;
    if (!("ph_" + k in ruDefaults)) ruDefaults["ph_" + k] = el.placeholder;
    el.placeholder = lang === "kz" ? (I18N.kz[k] || ruDefaults["ph_" + k]) : ruDefaults["ph_" + k];
  });
  $("#langBtn").textContent = lang === "kz" ? "РУС" : "ҚАЗ";
  renderTabs(); renderMenu(); renderBranches(); renderCart(); renderStatus();
}
$("#langBtn").onclick = () => { lang = lang === "ru" ? "kz" : "ru"; localStorage.setItem("jt_lang", lang); applyLang(); };

/* ---------- Меню ---------- */
function renderTabs() {
  $("#tabs").innerHTML = CATEGORIES.map(c =>
    `<button class="tab ${c.id === activeCat ? "on" : ""}" role="tab" data-cat="${c.id}">${c[lang]}</button>`).join("");
}
$("#tabs").onclick = e => {
  const b = e.target.closest(".tab"); if (!b) return;
  activeCat = b.dataset.cat; renderTabs(); renderMenu();
};
$("#search").oninput = renderMenu;

function renderMenu() {
  const q = $("#search").value.trim().toLowerCase();
  const list = MENU.filter(d =>
    (activeCat === "all" || d.cat === activeCat) &&
    (!q || (d.ru.join(" ") + " " + d.kz.join(" ")).toLowerCase().includes(q)));
  $("#menuGrid").innerHTML = list.length ? list.map(d => {
    const [name, desc] = dishText(d);
    const n = cart[d.id] || 0;
    return `<article class="dish">
      <div class="dish-img">${d.hit ? `<span class="tag">${t("_hit")}</span>` : ""}${d.e}</div>
      <div class="dish-body">
        <h3>${name}</h3><p>${desc}</p>
        <div class="dish-foot">
          <span class="price">${fmt(d.price)}</span>
          ${n ? `<div class="qty"><button data-dec="${d.id}" aria-label="−">−</button><b>${n}</b><button data-inc="${d.id}" aria-label="+">+</button></div>`
              : `<button class="add" data-inc="${d.id}" aria-label="Добавить">+</button>`}
        </div>
      </div></article>`;
  }).join("") : `<p class="empty">${t("_notfound")}</p>`;
}

/* ---------- Корзина ---------- */
function setQty(id, delta) {
  const before = cart[id] || 0;
  const n = Math.max(0, before + delta);
  if (n) cart[id] = n; else delete cart[id];
  localStorage.setItem("jt_cart", JSON.stringify(cart));
  if (delta > 0 && !before) toast(t("_add"));
  const badge = $("#cartCount"); badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  renderMenu(); renderCart();
}
document.addEventListener("click", e => {
  const inc = e.target.closest("[data-inc]"), dec = e.target.closest("[data-dec]");
  if (inc) setQty(+inc.dataset.inc, 1);
  if (dec) setQty(+dec.dataset.dec, -1);
});

function cartSum() {
  return Object.entries(cart).reduce((s, [id, n]) => s + MENU.find(d => d.id == id).price * n, 0);
}
function renderCart() {
  const entries = Object.entries(cart);
  const count = entries.reduce((s, [, n]) => s + n, 0);
  const sum = cartSum();
  const fee = orderType === "delivery" && count ? CONFIG.deliveryFee : 0;
  $("#cartCount").textContent = count;
  $("#cartItems").innerHTML = entries.length ? entries.map(([id, n]) => {
    const d = MENU.find(x => x.id == id);
    return `<div class="ci"><span class="em">${d.e}</span>
      <div class="nm">${dishText(d)[0]}<small>${fmt(d.price)} × ${n}</small></div>
      <div class="qty"><button data-dec="${d.id}">−</button><b>${n}</b><button data-inc="${d.id}">+</button></div></div>`;
  }).join("") + (fee ? `<div class="ci"><span class="em">🚚</span><div class="nm">${t("_delivery")}</div><b>${fmt(fee)}</b></div>` : "")
    : `<p class="empty">${t("_empty")}</p>`;
  $("#cartTotal").textContent = fmt(sum + fee);
  $("#cartTotalMini").textContent = fmt(sum);
  $("#address").style.display = orderType === "delivery" ? "" : "none";
}
const openCart = () => document.body.classList.add("cart-open");
const closeCart = () => document.body.classList.remove("cart-open");
$("#cartOpen").onclick = openCart; $("#cartOpen2").onclick = openCart;
$("#cartClose").onclick = closeCart; $("#overlay").onclick = closeCart;
document.addEventListener("keydown", e => e.key === "Escape" && closeCart());
$("#clearCart").onclick = () => { cart = {}; localStorage.removeItem("jt_cart"); renderMenu(); renderCart(); };
$("#orderType").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  orderType = b.dataset.v;
  $$("#orderType button").forEach(x => x.classList.toggle("on", x === b));
  renderCart();
};
$("#checkout").onclick = () => {
  const entries = Object.entries(cart);
  if (!entries.length) return toast(t("_empty"));
  const sum = cartSum();
  const addr = $("#address").value.trim();
  if (orderType === "delivery") {
    if (sum < CONFIG.deliveryMin) return toast(`${t("_min")}: ${fmt(CONFIG.deliveryMin)}`);
    if (!addr) { $("#address").focus(); return toast(t("_addrNeed")); }
  }
  const branch = $("#cartBranch").value;
  const lines = entries.map(([id, n]) => { const d = MENU.find(x => x.id == id); return `• ${d.ru[0]} × ${n} = ${fmt(d.price * n)}`; });
  const fee = orderType === "delivery" ? CONFIG.deliveryFee : 0;
  const msg = [
    "Сәлеметсіз бе! Заказ с сайта «Жеті тандыр»:", "", ...lines, "",
    orderType === "delivery" ? `Доставка: ${fmt(fee)}\nАдрес: ${addr}` : `Самовывоз`,
    `Филиал: ${branch}`, `Итого: ${fmt(sum + fee)}`
  ].join("\n");
  toast(t("_sent"));
  window.open(waUrl(msg), "_blank");
};

/* ---------- Филиалы ---------- */
const toMin = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
function isOpen(b, now = new Date()) {
  const m = now.getHours() * 60 + now.getMinutes();
  return m >= toMin(b.open) && m < toMin(b.close);
}
const gisLink = b => `https://2gis.kz/shymkent/search/${encodeURIComponent("Жеті тандыр " + b.addr)}`;

function renderBranches(highlight) {
  const q = ($("#branchSearch").value || "").trim().toLowerCase();
  const list = BRANCHES.filter(b => !q || (b.name + " " + b.addr).toLowerCase().includes(q));
  $("#branchList").innerHTML = list.length ? list.map(b => {
    const open = isOpen(b);
    return `<div class="branch ${highlight === b.name ? "near" : ""}">
      <h3>${b.name}</h3>
      <div class="meta">📍 ${b.addr}</div>
      <div class="meta">🕘 ${b.open}–${b.close} · <b style="color:${open ? "var(--green)" : "var(--terracotta)"}">${open ? t("_openNow") : t("_closed")}</b></div>
      <div class="actions">
        <a class="primary" href="${gisLink(b)}" target="_blank" rel="noopener">${t("_route")}</a>
        <a href="tel:${CONFIG.phone.replace(/\s/g, "")}">${t("_call")}</a>
      </div></div>`;
  }).join("") : `<p class="empty">${t("_notfound")}</p>`;

  const opts = BRANCHES.map(b => `<option>${b.name} — ${b.addr}</option>`).join("");
  const keep = [$("#branchSelect").value, $("#cartBranch").value];
  $("#branchSelect").innerHTML = opts; $("#cartBranch").innerHTML = opts;
  if (keep[0]) $("#branchSelect").value = keep[0];
  if (keep[1]) $("#cartBranch").value = keep[1];
}
$("#branchSearch").oninput = () => renderBranches();
// «Ближайший» — 2ГИС сам покажет ближайшие точки сети по геолокации пользователя
$("#nearest").onclick = () => {
  if (!navigator.geolocation) return window.open("https://2gis.kz/shymkent/search/" + encodeURIComponent("Жеті тандыр"), "_blank");
  navigator.geolocation.getCurrentPosition(
    p => window.open(`https://2gis.kz/shymkent/search/${encodeURIComponent("Жеті тандыр")}?m=${p.coords.longitude},${p.coords.latitude}/15`, "_blank"),
    () => window.open("https://2gis.kz/shymkent/search/" + encodeURIComponent("Жеті тандыр"), "_blank"));
};

function renderStatus() {
  const n = BRANCHES.filter(b => isOpen(b)).length;
  const el = $("#openStatus");
  el.classList.toggle("closed", !n);
  el.innerHTML = `<i></i>${n ? `${n} ${t("_branchesOpen")}` : t("_allClosed")}`;
}

/* ---------- Бронь ---------- */
const form = $("#bookingForm");
form.date.min = new Date().toISOString().slice(0, 10);
form.date.value = form.date.min;
form.onsubmit = e => {
  e.preventDefault();
  const f = Object.fromEntries(new FormData(form));
  const msg = [
    "Сәлеметсіз бе! Хочу забронировать стол (с сайта):",
    `Имя: ${f.name}`, `Телефон: ${f.phone}`, `Дата: ${f.date} в ${f.time}`,
    `Гостей: ${f.guests}`, `Филиал: ${f.branch}`, f.comment ? `Комментарий: ${f.comment}` : ""
  ].filter(Boolean).join("\n");
  toast(t("_sent"));
  window.open(waUrl(msg), "_blank");
};

/* ---------- Прочее ---------- */
$("#burger").onclick = () => document.body.classList.toggle("nav-open");
$$("#nav a").forEach(a => a.onclick = () => document.body.classList.remove("nav-open"));
$("#waLink").href = waUrl("Сәлеметсіз бе! Вопрос по «Жеті тандыр»");
$("#callBtn").href = "tel:" + CONFIG.phone.replace(/\s/g, "");

applyLang();
setInterval(() => { renderStatus(); }, 60000);
