/* =====================================================================
   ASYL BARBERSHOP — НАСТРОЙКИ
   Всё, что может понадобиться поменять, — в этом блоке.
   ===================================================================== */
const CONFIG = {
  // Заявки на запись, отзывы и жалобы приходят на эту почту (через formsubmit.co).
  // При первой заявке придёт письмо «Activate form» — нажмите кнопку в нём.
  email: "serikbayniyazbek@gmail.com",

  phone: "",            // например "+77053130000". Пока пусто — кнопка «Звонок» ведёт в карточку 2ГИС, где виден номер
  whatsapp: "",         // только цифры, например "77053130000". Пусто — кнопки WhatsApp скрыты
  instagram: "",        // например "https://www.instagram.com/asyl.barbershop/". Пусто — кнопка скрыта

  gisFirm: "70000001076293819",        // id карточки в 2ГИС
  gisCity: "karaganda",
  gisKey: "",           // ключ API 2ГИС для живых отзывов (dev.2gis.com). Пусто — показываем рейтинг из CONFIG.rating
  rating: 4.9,          // рейтинг по данным 2ГИС (обновится сам, если указан gisKey)
  minStars: 5,          // какие отзывы показывать
  reviewsLimit: 6,

  open: "10:00", close: "21:00",  // ежедневно
  slotStep: 30,                    // шаг записи, минут
  daysAhead: 14
};

const SERVICES = [
  { group: "cut", id: "cut",      price: 5000, dur: 60, ru: ["Мужская стрижка", "Консультация, мытьё головы, укладка"], kz: ["Ерлер шаш қиюы", "Кеңес, бас жуу, сәндеу"] },
  { group: "cut", id: "clipper",  price: 3500, dur: 30, ru: ["Стрижка машинкой", "Одна-две насадки"], kz: ["Машинкамен қию", "Бір-екі саптама"] },
  { group: "cut", id: "fade",     price: 5500, dur: 60, ru: ["Фейд / андеркат", "Плавный переход от кожи"], kz: ["Фейд / андеркат", "Терімен біркелкі ауысу"] },
  { group: "cut", id: "kids",     price: 3500, dur: 45, ru: ["Детская стрижка", "До 12 лет"], kz: ["Балалар шаш қиюы", "12 жасқа дейін"] },
  { group: "beard", id: "beard",  price: 3500, dur: 30, ru: ["Оформление бороды", "Форма, контур, уход"], kz: ["Сақалды сәндеу", "Пішін, контур, күтім"] },
  { group: "beard", id: "combo",  price: 8000, dur: 90, ru: ["Стрижка + борода", "Комплекс со скидкой"], kz: ["Шаш + сақал", "Жеңілдікпен кешен"] },
  { group: "beard", id: "shave",  price: 4500, dur: 45, ru: ["Королевское бритьё", "Опасная бритва, горячее полотенце"], kz: ["Корольдік қырыну", "Ұстара, ыстық сүлгі"] },
  { group: "extra", id: "grey",   price: 4000, dur: 30, ru: ["Камуфляж седины", "Тонирование волос или бороды"], kz: ["Ақ шашты бояу", "Шаш немесе сақалды реңдеу"] },
  { group: "extra", id: "wax",    price: 1500, dur: 15, ru: ["Воск", "Нос или уши"], kz: ["Балауыз", "Мұрын немесе құлақ"] },
  { group: "extra", id: "style",  price: 2000, dur: 15, ru: ["Укладка", "Средства для стайлинга"], kz: ["Сәндеу", "Стайлинг құралдары"] }
];
const GROUPS = { cut: { ru: "Стрижки", kz: "Шаш қию" }, beard: { ru: "Борода и бритьё", kz: "Сақал және қырыну" }, extra: { ru: "Дополнительно", kz: "Қосымша" } };

// Фото работ: положите в img/works/ файлы 1.jpg, 2.jpg … 12.jpg — сайт покажет те, что есть.
const WORKS_COUNT = 12;

/* =====================================================================
   ПЕРЕВОДЫ (казахский; русский берётся из HTML)
   ===================================================================== */
const KZ = {
  nav_services: "Қызметтер", nav_works: "Жұмыстар", nav_reviews: "Пікірлер", nav_contacts: "Байланыс", book: "Жазылу",
  hero_kicker: "Қарағанды · Бұқар жырау, 96",
  hero_t1: "Қайта келгің", hero_t2: "келетін", hero_t3: "шаш қию",
  hero_text: "Ерлер шаш қиюы, сақал және ұстарамен қырыну. Кезексіз — алдын ала жазылу арқылы, өзіңізге ыңғайлы уақытта.",
  hero_cta: "Онлайн жазылу", hero_prices: "Бағалар",
  s1: "2ГИС рейтингі", s2: "демалыссыз", s3b: "5000 ₸-дан", s3: "ерлер шаш қиюы", s4b: "1 минут", s4: "онлайн жазылу",
  sv_kicker: "Прайс", sv_title: "Қызметтер мен бағалар", sv_sub: "Жазылуға қосу үшін «+» батырмасын басыңыз. Сома өзі есептеледі.",
  sv_note: "Бағалар шамамен көрсетілген, шаштың ұзындығы мен шеберге байланысты — нақты бағаны әкімші айтады.",
  wk_kicker: "Портфолио", wk_title: "Біздің жұмыстар",
  bk_kicker: "Онлайн жазылу", bk_title: "Шаш қиюға жазылу", bk_sub: "Қызметті, күн мен уақытты таңдаңыз. Әкімші телефон арқылы растайды.",
  st1: "Қызметтер", st2: "Күні мен уақыты", st3: "Сіздің деректеріңіз",
  l_name: "Аты-жөні", l_phone: "Телефон", l_comment: "Тілектер", comment_ph: "Мысалы: өткен жолғы шеберге",
  sum_services: "Қызметтер", sum_when: "Қашан", sum_time: "Ұзақтығы", sum_total: "Барлығы", bk_send: "Жазылу",
  bk_privacy: "Батырманы басу арқылы әкімшінің көрсетілген нөмір бойынша хабарласуына келісесіз.",
  done_title: "Сіз жазылдыңыз!", done_cal: "Күнтізбеге қосу", done_new: "Жаңа жазылу",
  rv_kicker: "Пікірлер", rv_title: "Клиенттер не дейді", rv_all: "2ГИС-тегі барлық пікірлер",
  fb_review: "Пікір қалдыру", fb_complaint: "Шағым / ұсыныс", l_review: "Пікіріңіз", send: "Жіберу", fb_hint: "Хабарламаны барбершоп әкімшісі алады.",
  ct_kicker: "Байланыс", ct_title: "Сізді күтеміз", ct_addr_l: "Мекенжай", ct_addr: "Қарағанды, Бұқар жырау даңғ., 96",
  ct_hours_l: "Жұмыс уақыты", ct_hours: "Күн сайын 10:00-ден 21:00-ге дейін", ct_phone_l: "Телефон", ct_route: "2ГИС-те бағыт", ct_open_map: "Картадан ашу →",
  footer_note: "Сайттың сынақ нұсқасы. Бағалар мен деректер әкімшілікпен нақтыланады.", d_call: "Қоңырау"
};

const T = {
  ru: { min: "мин", h: "ч", from: "от", pickService: "Выберите хотя бы одну услугу", pickSlot: "Выберите время", fill: "Заполните имя и телефон",
        noSlots: "На этот день свободного времени не осталось — выберите другой день", sending: "Отправляем…",
        sendErr: "Не удалось отправить. Позвоните нам — кнопка внизу экрана.", activate: "Форма ещё не активирована: проверьте почту администратора.",
        doneText: (w, s) => `${w}. ${s}. Администратор перезвонит, чтобы подтвердить запись.`, fbOk: "Спасибо! Сообщение получено.", stars: "Поставьте оценку",
        open: "Сейчас открыто · до 21:00", closed: "Сейчас закрыто · откроемся в 10:00", rating: "в 2ГИС", ratingSrc: "рейтинг по данным 2ГИС",
        count: n => `${n} оценок`, noLive: "Отзывы клиентов — в 2ГИС", noLiveText: "Почитайте, что пишут клиенты Asyl в 2ГИС, или оставьте свой отзыв ниже.",
        guest: "Клиент", lReview: "Ваш отзыв", lComplaint: "Что случилось? Опишите подробнее", phoneGis: "смотреть в 2ГИС",
        today: "Сегодня", tomorrow: "Завтра", added: "Добавлено в запись", removed: "Убрано из записи" },
  kz: { min: "мин", h: "сағ", from: "", pickService: "Кем дегенде бір қызметті таңдаңыз", pickSlot: "Уақытты таңдаңыз", fill: "Аты-жөні мен телефонды толтырыңыз",
        noSlots: "Бұл күнге бос уақыт қалмады — басқа күнді таңдаңыз", sending: "Жіберілуде…",
        sendErr: "Жіберу мүмкін болмады. Бізге қоңырау шалыңыз — батырма төменде.", activate: "Форма әлі белсендірілмеген: әкімші поштасын тексеріңіз.",
        doneText: (w, s) => `${w}. ${s}. Әкімші жазылуды растау үшін қоңырау шалады.`, fbOk: "Рақмет! Хабарлама қабылданды.", stars: "Баға қойыңыз",
        open: "Қазір ашық · 21:00-ге дейін", closed: "Қазір жабық · 10:00-де ашыламыз", rating: "2ГИС-те", ratingSrc: "2ГИС деректері бойынша рейтинг",
        count: n => `${n} баға`, noLive: "Клиенттер пікірі — 2ГИС-те", noLiveText: "Asyl клиенттерінің 2ГИС-тегі пікірлерін оқыңыз немесе төменде өз пікіріңізді қалдырыңыз.",
        guest: "Клиент", lReview: "Пікіріңіз", lComplaint: "Не болды? Толығырақ жазыңыз", phoneGis: "2ГИС-тен қараңыз",
        today: "Бүгін", tomorrow: "Ертең", added: "Жазылуға қосылды", removed: "Жазылудан алынды" }
};
const WD = { ru: ["вс", "пн", "вт", "ср", "чт", "пт", "сб"], kz: ["жс", "дс", "сс", "ср", "бс", "жм", "сн"] };
const MON = { ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
              kz: ["қаң", "ақп", "нау", "сәу", "мам", "мау", "шіл", "там", "қыр", "қаз", "қар", "жел"] };

/* =====================================================================
   ЛОГИКА
   ===================================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmt = n => n.toLocaleString("ru-RU").replace(/ |,/g, " ") + " ₸";
const toMin = s => { const [h, m] = s.split(":").map(Number); return h * 60 + m; };
const hhmm = m => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
const t = k => T[lang][k];

let lang = localStorage.getItem("asyl_lang") === "kz" ? "kz" : "ru";
const picked = new Set();
let dayOffset = 0, slot = null, stars = 0, fbType = "review", lastBooking = null;
let live = { rating: null, count: null, reviews: null };
const RU = {}, RU_PH = {};

const gisUrl = (tab = "") => `https://2gis.kz/${CONFIG.gisCity}/firm/${CONFIG.gisFirm}${tab}`;
const waUrl = text => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

function toast(text, ms = 2400) {
  const el = $("#toast"); el.textContent = text; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), ms);
}
const durText = m => m >= 60 ? `${Math.floor(m / 60)} ${t("h")}${m % 60 ? ` ${m % 60} ${t("min")}` : ""}` : `${m} ${t("min")}`;
const priceText = p => (t("from") ? `${t("from")} ` : "") + fmt(p) + (lang === "kz" ? "-дан" : "");

/* ---------- Язык ---------- */
function applyLang() {
  document.documentElement.lang = lang === "kz" ? "kk" : "ru";
  $$("[data-i18n]").forEach(el => { const k = el.dataset.i18n; if (!(k in RU)) RU[k] = el.innerHTML; el.innerHTML = lang === "kz" && KZ[k] ? KZ[k] : RU[k]; });
  $$("[data-i18n-ph]").forEach(el => { const k = el.dataset.i18nPh; if (!(k in RU_PH)) RU_PH[k] = el.placeholder; el.placeholder = lang === "kz" && KZ[k] ? KZ[k] : RU_PH[k]; });
  $$(".lang button").forEach(b => b.classList.toggle("on", b.dataset.lang === lang));
  renderServices(); renderPick(); renderDays(); renderSlots(); renderSummary(); renderStatus(); renderRating(); renderReviews(); setFb(fbType); renderPhone();
}
$$(".lang button").forEach(b => b.onclick = () => { if (b.dataset.lang !== lang) { lang = b.dataset.lang; localStorage.setItem("asyl_lang", lang); applyLang(); } });

/* ---------- Шапка и ссылки ---------- */
const header = $("#header");
const onScroll = () => header.classList.toggle("solid", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#burger").onclick = () => document.body.classList.toggle("nav-open");
$$("#nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));

$$("[data-gis]").forEach(a => a.href = gisUrl());
$$("[data-gis-reviews]").forEach(a => a.href = gisUrl("/tab/reviews"));
$$("[data-tel]").forEach(a => { a.href = CONFIG.phone ? `tel:${CONFIG.phone}` : gisUrl(); if (!CONFIG.phone) { a.target = "_blank"; a.rel = "noopener"; } });
$$("[data-wa]").forEach(a => CONFIG.whatsapp ? (a.href = waUrl("Сәлеметсіз бе! Пишу с сайта Asyl Barbershop.")) : (a.hidden = true));
$$("[data-ig]").forEach(a => CONFIG.instagram ? (a.href = CONFIG.instagram) : (a.hidden = true));
function renderPhone() { $("#phoneText").textContent = CONFIG.phone ? CONFIG.phone.replace(/^\+7(\d{3})(\d{3})(\d{2})(\d{2})$/, "+7 $1 $2 $3 $4") : t("phoneGis"); }

function renderStatus() {
  const d = new Date(), m = d.getHours() * 60 + d.getMinutes(), open = m >= toMin(CONFIG.open) && m < toMin(CONFIG.close);
  const el = $("#openStatus"); el.classList.toggle("closed", !open); el.innerHTML = `<i></i>${open ? t("open") : t("closed")}`;
}

/* ---------- Прайс ---------- */
function renderServices() {
  $("#serviceList").innerHTML = Object.keys(GROUPS).map(g => `<div class="svc-group"><h3>${GROUPS[g][lang]}</h3>${
    SERVICES.filter(s => s.group === g).map(s => `<div class="svc">
      <div class="svc-info"><div class="svc-name">${esc(s[lang][0])}</div><div class="svc-desc">${esc(s[lang][1])} · ${durText(s.dur)}</div></div>
      <div class="svc-price">${fmt(s.price)}</div>
      <button class="svc-add ${picked.has(s.id) ? "on" : ""}" data-toggle="${s.id}" aria-label="${esc(s[lang][0])}">${picked.has(s.id) ? "✓" : "+"}</button>
    </div>`).join("")}</div>`).join("");
}
function toggle(id, fromPrice) {
  picked.has(id) ? picked.delete(id) : picked.add(id);
  if (fromPrice) toast(picked.has(id) ? t("added") : t("removed"), 1200);
  renderServices(); renderPick(); renderSlots(); renderSummary();
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-toggle]"); if (b) toggle(b.dataset.toggle, b.classList.contains("svc-add"));
});

/* ---------- Работы ---------- */
(function renderWorks() {
  const grid = $("#worksGrid");
  grid.innerHTML = Array.from({ length: WORKS_COUNT }, (_, i) => `<figure hidden><img src="img/works/${i + 1}.jpg" alt="Работа барбершопа Asyl" loading="lazy"></figure>`).join("");
  $("#works").hidden = true;
  $$("figure", grid).forEach(f => { const img = $("img", f); img.onload = () => { f.hidden = false; $("#works").hidden = false; }; img.onerror = () => f.remove(); });
})();

/* ---------- Запись ---------- */
const totalDur = () => [...picked].reduce((s, id) => s + SERVICES.find(x => x.id === id).dur, 0);
const totalPrice = () => [...picked].reduce((s, id) => s + SERVICES.find(x => x.id === id).price, 0);
const dayDate = off => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + off); return d; };
const dayLabel = off => { const d = dayDate(off); return off === 0 ? t("today") : off === 1 ? t("tomorrow") : `${WD[lang][d.getDay()]}, ${d.getDate()} ${MON[lang][d.getMonth()]}`; };

function renderPick() {
  $("#pickServices").innerHTML = SERVICES.map(s => `<button type="button" class="chip ${picked.has(s.id) ? "on" : ""}" data-toggle="${s.id}">${esc(s[lang][0])}<small>${fmt(s.price)}</small></button>`).join("");
}
function renderDays() {
  $("#days").innerHTML = Array.from({ length: CONFIG.daysAhead }, (_, i) => {
    const d = dayDate(i);
    return `<button type="button" class="day ${i === dayOffset ? "on" : ""}" data-day="${i}"><small>${i === 0 ? t("today") : WD[lang][d.getDay()]}</small><b>${d.getDate()}</b><small>${MON[lang][d.getMonth()]}</small></button>`;
  }).join("");
}
$("#days").addEventListener("click", e => { const b = e.target.closest("[data-day]"); if (!b) return; dayOffset = +b.dataset.day; slot = null; renderDays(); renderSlots(); renderSummary(); });

function renderSlots() {
  const dur = Math.max(totalDur(), CONFIG.slotStep), open = toMin(CONFIG.open), close = toMin(CONFIG.close);
  const now = new Date(), nowMin = dayOffset === 0 ? now.getHours() * 60 + now.getMinutes() + 30 : -1;
  const list = [];
  for (let m = open; m + dur <= close; m += CONFIG.slotStep) list.push({ m, off: m < nowMin });
  if (slot !== null && !list.some(x => x.m === slot && !x.off)) slot = null;
  $("#slots").innerHTML = list.some(x => !x.off)
    ? list.map(x => `<button type="button" class="slot ${x.m === slot ? "on" : ""}" data-slot="${x.m}" ${x.off ? "disabled" : ""}>${hhmm(x.m)}</button>`).join("")
    : `<p class="slots-empty">${t("noSlots")}</p>`;
}
$("#slots").addEventListener("click", e => { const b = e.target.closest("[data-slot]"); if (!b || b.disabled) return; slot = +b.dataset.slot; renderSlots(); renderSummary(); });

function renderSummary() {
  const names = [...picked].map(id => SERVICES.find(x => x.id === id)[lang][0]);
  $("#sumServices").textContent = names.length ? names.join(", ") : "—";
  $("#sumWhen").textContent = slot !== null ? `${dayLabel(dayOffset)}, ${hhmm(slot)}` : "—";
  $("#sumDur").textContent = picked.size ? durText(totalDur()) : "—";
  $("#sumTotal").textContent = (picked.size && t("from") ? t("from") + " " : "") + fmt(totalPrice());
}

/* ---------- Отправка писем (formsubmit.co) ---------- */
async function sendMail(subject, fields) {
  const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(CONFIG.email)}`, {
    method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...fields })
  });
  const j = await res.json().catch(() => ({}));
  if (String(j.success) !== "true") { const e = new Error(j.message || "fail"); e.activation = /activat/i.test(j.message || ""); throw e; }
}
async function withButton(btn, job) {
  const label = btn.innerHTML; btn.disabled = true; btn.textContent = t("sending");
  try { await job(); return true; } catch (e) { toast(e.activation ? t("activate") : t("sendErr"), 5000); return false; }
  finally { btn.disabled = false; btn.innerHTML = label; }
}
function requireFields(form, names) {
  let ok = true;
  names.forEach(n => { const el = form.elements[n]; const bad = !el.value.trim() || (el.type === "tel" && el.value.replace(/\D/g, "").length < 10); el.classList.toggle("invalid", bad); if (bad) ok = false; });
  return ok;
}

const bForm = $("#bookingForm");
bForm.addEventListener("submit", async e => {
  e.preventDefault();
  if (!picked.size) { toast(t("pickService")); return $("#pickServices").scrollIntoView({ block: "center" }); }
  if (slot === null) { toast(t("pickSlot")); return $("#slots").scrollIntoView({ block: "center" }); }
  if (!requireFields(bForm, ["name", "phone"])) return toast(t("fill"));
  const f = Object.fromEntries(new FormData(bForm));
  const d = dayDate(dayOffset), dateStr = d.toLocaleDateString("ru-RU"), timeStr = hhmm(slot);
  const svc = [...picked].map(id => SERVICES.find(x => x.id === id));
  const ok = await withButton($("button[type=submit]", bForm), () => sendMail(`Запись: ${dateStr} в ${timeStr} — ${f.name}`, {
    "Тип": "Онлайн-запись", "Имя": f.name, "Телефон": f.phone, "Дата": dateStr, "Время": timeStr,
    "Услуги": svc.map(s => s.ru[0]).join(", "), "Длительность": `${totalDur()} мин`, "Сумма (ориентир.)": fmt(totalPrice()),
    "Пожелания": f.comment || "—", "Язык сайта": lang.toUpperCase()
  }));
  if (!ok) return;
  lastBooking = { start: new Date(d.getTime() + slot * 6e4), dur: totalDur(), services: svc.map(s => s[lang][0]).join(", ") };
  $("#doneText").textContent = t("doneText")(`${dayLabel(dayOffset)}, ${timeStr}`, lastBooking.services);
  bForm.hidden = true; $("#bookingDone").hidden = false;
  $("#booking").scrollIntoView();
});
$("#newBooking").onclick = () => {
  bForm.reset(); picked.clear(); slot = null; dayOffset = 0;
  $("#bookingDone").hidden = true; bForm.hidden = false;
  renderServices(); renderPick(); renderDays(); renderSlots(); renderSummary();
};
// Файл .ics — запись в календарь телефона
$("#addCal").onclick = () => {
  if (!lastBooking) return;
  const z = dt => dt.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(lastBooking.start.getTime() + lastBooking.dur * 6e4);
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Asyl Barbershop//RU", "BEGIN:VEVENT",
    `UID:${Date.now()}@asyl`, `DTSTAMP:${z(new Date())}`, `DTSTART:${z(lastBooking.start)}`, `DTEND:${z(end)}`,
    `SUMMARY:Asyl Barbershop — ${lastBooking.services}`, "LOCATION:Караганда\\, пр. Бухар-жырау\\, 96",
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Asyl Barbershop", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], { type: "text/calendar" })); a.download = "asyl-barbershop.ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
};

/* ---------- Отзыв / жалоба ---------- */
const fbForm = $("#feedbackForm");
function setFb(type) {
  fbType = type;
  $$("#fbTabs button").forEach(b => b.classList.toggle("on", b.dataset.fb === type));
  $("#stars").hidden = type !== "review"; $("#fbPhone").hidden = type !== "complaint";
  $("#fbLabel").textContent = type === "review" ? t("lReview") : t("lComplaint");
}
$("#fbTabs").addEventListener("click", e => { const b = e.target.closest("button"); if (b) setFb(b.dataset.fb); });
const paint = () => $$("#stars button").forEach(b => b.classList.toggle("on", +b.dataset.v <= stars));
$("#stars").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { stars = +b.dataset.v; paint(); } });
fbForm.addEventListener("submit", async e => {
  e.preventDefault();
  if (!requireFields(fbForm, ["name", "message"])) return toast(t("fill"));
  if (fbType === "review" && !stars) return toast(t("stars"));
  const f = Object.fromEntries(new FormData(fbForm)), rev = fbType === "review";
  const ok = await withButton($("button[type=submit]", fbForm), () => sendMail(rev ? `Отзыв ${"★".repeat(stars)} — ${f.name}` : `ЖАЛОБА — ${f.name}`, {
    "Тип": rev ? "Отзыв" : "Жалоба / предложение", "Имя": f.name, ...(rev ? { "Оценка": `${stars} из 5` } : { "Телефон": f.phone || "—" }),
    "Сообщение": f.message, "Язык сайта": lang.toUpperCase()
  }));
  if (ok) { toast(t("fbOk"), 3500); fbForm.reset(); stars = 0; paint(); }
});

/* ---------- Рейтинг и отзывы 2ГИС ---------- */
const starStr = v => "★★★★★".slice(0, Math.round(v)) + "☆☆☆☆☆".slice(0, 5 - Math.round(v));
function renderRating() {
  const v = (live.rating || CONFIG.rating).toFixed(1);
  $("#heroRating").href = gisUrl("/tab/reviews");
  $("#heroRating").innerHTML = `<b>★ ${v}</b> ${t("rating")}`;
  $("#stripRating").textContent = v;
  $("#ratingBig").innerHTML = `<b>${v}</b><div><span class="st">${starStr(+v)}</span><small>${t("ratingSrc")}${live.count ? " · " + t("count")(live.count) : ""}</small></div>`;
}
function renderReviews() {
  const list = $("#reviewList");
  list.innerHTML = live.reviews && live.reviews.length
    ? live.reviews.map(r => `<article class="review"><span class="st">${starStr(r.rating)}</span><p>${esc(r.text)}</p>
        <footer><b>${esc(r.name || t("guest"))}</b><span>${r.date ? new Date(r.date).toLocaleDateString(lang === "kz" ? "kk-KZ" : "ru-RU") : ""} · 2ГИС</span></footer></article>`).join("")
    : `<div class="reviews-empty"><b>${t("noLive")}</b>${t("noLiveText")}</div>`;
}
async function loadGis() {
  if (!CONFIG.gisKey) return;
  try {
    const u = `https://public-api.reviews.2gis.com/2.0/branches/${CONFIG.gisFirm}/reviews?limit=50&sort_by=date_created&fields=meta.branch_rating,meta.branch_reviews_count&locale=ru_KZ&key=${CONFIG.gisKey}`;
    const j = await (await fetch(u)).json();
    if (j.meta?.branch_rating) live.rating = Number(j.meta.branch_rating);
    if (j.meta?.branch_reviews_count) live.count = Number(j.meta.branch_reviews_count);
    live.reviews = (j.reviews || []).filter(x => x.rating >= CONFIG.minStars && (x.text || "").trim().length >= 40)
      .slice(0, CONFIG.reviewsLimit).map(x => ({ rating: x.rating, text: x.text, name: x.user?.name, date: x.date_created }));
    renderRating(); renderReviews();
  } catch { /* остаётся рейтинг из настроек */ }
}

/* ---------- Старт ---------- */
applyLang();
loadGis();
setInterval(renderStatus, 60_000);
setInterval(() => { if (dayOffset === 0) renderSlots(); }, 60_000);
if (CONFIG.gisKey) setInterval(loadGis, 10 * 60_000);
