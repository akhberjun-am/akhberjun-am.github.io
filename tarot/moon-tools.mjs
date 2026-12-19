import { calculateMoon, todayAt } from "./moon-astronomy.mjs";

const cities = [
  { id: "yerevan", label: "ایروان", latitude: 40.1792, longitude: 44.4991, timeZone: "Asia/Yerevan" },
  { id: "tehran", label: "تهران", latitude: 35.6892, longitude: 51.3890, timeZone: "Asia/Tehran" },
  { id: "tbilisi", label: "تفلیس", latitude: 41.7151, longitude: 44.8271, timeZone: "Asia/Tbilisi" },
  { id: "dubai", label: "دبی", latitude: 25.2048, longitude: 55.2708, timeZone: "Asia/Dubai" },
  { id: "istanbul", label: "استانبول", latitude: 41.0082, longitude: 28.9784, timeZone: "Europe/Istanbul" },
  { id: "moscow", label: "مسکو", latitude: 55.7558, longitude: 37.6173, timeZone: "Europe/Moscow" },
  { id: "berlin", label: "برلین", latitude: 52.52, longitude: 13.405, timeZone: "Europe/Berlin" },
  { id: "london", label: "لندن", latitude: 51.5072, longitude: -0.1276, timeZone: "Europe/London" },
  { id: "tromso", label: "ترومسو", latitude: 69.6492, longitude: 18.9553, timeZone: "Europe/Oslo" },
  { id: "new-york", label: "نیویورک", latitude: 40.7128, longitude: -74.0060, timeZone: "America/New_York" },
  { id: "sydney", label: "سیدنی", latitude: -33.8688, longitude: 151.2093, timeZone: "Australia/Sydney" },
];

const phaseNames = {
  new: "ماه نو",
  waxingCrescent: "هلال افزاینده",
  firstQuarter: "تربیع اول",
  waxingGibbous: "کوژ افزاینده",
  full: "ماه کامل",
  waningGibbous: "کوژ کاهنده",
  lastQuarter: "تربیع آخر",
  waningCrescent: "هلال کاهنده",
};

const preferencesKey = "fal-sky-city";
const minimumDate = "1900-01-01";
const maximumDate = "2100-12-31";

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function field(label, control) {
  const node = element("label", null, "moon-field");
  node.append(element("span", label), control);
  return node;
}

function eventRow(label) {
  const row = element("div", null, "moon-event");
  const value = element("dd");
  row.append(element("dt", label), value);
  return { row, value };
}

function sourceLink(label, href) {
  const link = element("a", label);
  link.href = href;
  return link;
}

function savedCity() {
  try {
    const selected = localStorage.getItem(preferencesKey);
    return cities.find(({ id }) => id === selected) ?? cities[0];
  } catch {
    return cities[0];
  }
}

function saveCity(city) {
  try {
    localStorage.setItem(preferencesKey, city.id);
  } catch {
    // The selected city still works in the current page when storage is disabled.
  }
}

function drawMoon(canvas, waxing, illumination) {
  const context = canvas.getContext("2d");
  if (!context) return;

  const center = canvas.width / 2;
  const radius = center - 10;
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.save();
  context.beginPath();
  context.arc(center, center, radius, 0, 2 * Math.PI);
  context.clip();

  const night = context.createRadialGradient(center, center, 0, center, center, radius);
  night.addColorStop(0, "#2e2d49");
  night.addColorStop(1, "#15162a");
  context.fillStyle = night;
  context.fillRect(0, 0, canvas.width, canvas.height);

  const terminator = radius * Math.abs(2 * illumination / 100 - 1);
  context.beginPath();
  context.arc(center, center, radius, -Math.PI / 2, Math.PI / 2, !waxing);
  if (terminator > 0.001) {
    context.ellipse(center, center, terminator, radius, 0, Math.PI / 2, -Math.PI / 2,
      waxing !== (illumination > 50));
  } else {
    context.lineTo(center, center - radius);
  }
  context.closePath();
  context.clip();

  const glow = context.createRadialGradient(center, center, radius * 0.15, center, center, radius);
  glow.addColorStop(0, "#fff0c4");
  glow.addColorStop(0.7, "#e1c9a4");
  glow.addColorStop(1, "#bca78e");
  context.fillStyle = glow;
  context.fillRect(0, 0, canvas.width, canvas.height);
  for (const [x, y, size] of [[.33, .36, .1], [.55, .3, .08], [.65, .52, .12], [.42, .66, .07], [.7, .7, .047], [.26, .57, .049]]) {
    const crater = context.createRadialGradient(x * canvas.width, y * canvas.height, 0,
      x * canvas.width, y * canvas.height, size * canvas.width);
    crater.addColorStop(0, "#7b659f4f");
    crater.addColorStop(1, "#7b659f00");
    context.fillStyle = crater;
    context.fillRect(0, 0, canvas.width, canvas.height);
  }
  context.restore();
}

function showTimes(node, dates, formatter) {
  if (!dates.length) {
    node.textContent = "در این روز رخ نمی‌دهد";
    return;
  }
  node.replaceChildren();
  for (const [index, date] of dates.entries()) {
    const time = element("time", formatter.format(date));
    time.dateTime = date.toISOString();
    if (index > 0) node.append(" · ");
    node.append(time);
  }
}

export function renderMoon(root) {
  const locale = document.documentElement.lang;
  const percentage = new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 });
  let city = savedCity();
  const select = element("select");
  for (const place of cities) {
    const option = element("option", place.label);
    option.value = place.id;
    select.append(option);
  }
  select.value = city.id;

  const date = element("input");
  date.type = "date";
  date.min = minimumDate;
  date.max = maximumDate;
  date.required = true;
  date.value = todayAt(city.timeZone);
  const fields = element("div", null, "moon-fields");
  fields.append(field("شهر", select), field("تاریخ میلادی", date));

  const canvas = element("canvas", null, "moon-disc");
  canvas.width = 384;
  canvas.height = 384;
  canvas.setAttribute("aria-hidden", "true");
  const phaseName = element("h2");
  const illuminated = element("p", null, "moon-illumination");
  const phaseInfo = element("div");
  phaseInfo.append(element("p", "فاز ماه", "moon-kicker"), phaseName, illuminated);
  const feature = element("div", null, "moon-feature");
  feature.append(canvas, phaseInfo);

  const rise = eventRow("طلوع ماه");
  const set = eventRow("غروب ماه");
  const events = element("dl", null, "moon-events");
  events.append(rise.row, set.row);
  const localTime = element("p", null, "moon-local muted");
  const report = element("div", null, "moon-report");
  report.append(feature, events, localTime);

  const feedback = element("p", null, "moon-feedback");
  feedback.setAttribute("role", "status");
  const status = element("p", null, "sr-only");
  status.setAttribute("role", "status");

  const method = element("details", null, "moon-method");
  const links = element("ul");
  for (const link of [
    sourceLink("فازهای ماه · ناسا", "https://science.nasa.gov/moon/moon-phases/"),
    sourceLink("روش محاسبات مداری · پل شلیتر", "https://www.stjarnhimlen.se/comp/ppcomp.html"),
    sourceLink("تعریف طلوع و غروب · رصدخانهٔ نیروی دریایی آمریکا", "https://aa.usno.navy.mil/faq/RST_defs"),
  ]) {
    const entry = element("li");
    entry.append(link);
    links.append(entry);
  }
  method.append(
    element("summary", "روش محاسبه و منابع"),
    element("p", "درصد بخش روشن و شکل ماه برای ظهر محلی‌اند. ماه نو، تربیع‌ها و ماه کامل در روز وقوعشان نشان داده می‌شوند."),
    element("p", "زمان تقریبی طلوع و غروب برای افق باز و شرایط معمول جو محاسبه می‌شود. کوه‌ها و ساختمان‌ها می‌توانند زمان مشاهده را تغییر دهند."),
    element("p", "شکل ماه شماتیک است. جهت دیده‌شدن هلال به شهر و ساعت بستگی دارد."),
    links,
  );

  function update(announce = false) {
    if (!date.value || !date.validity.valid) {
      feedback.textContent = "یک تاریخ میلادی بین ۱۹۰۰ و ۲۱۰۰ انتخاب کن.";
      report.hidden = true;
      return;
    }
    let result;
    try {
      result = calculateMoon({ date: date.value, latitude: city.latitude, longitude: city.longitude, timeZone: city.timeZone });
    } catch {
      feedback.textContent = "محاسبه برای این تاریخ ممکن نیست. تاریخ دیگری انتخاب کن.";
      report.hidden = true;
      return;
    }

    const timeFormatter = new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: city.timeZone });
    const phase = phaseNames[result.phase];
    phaseName.textContent = phase;
    illuminated.textContent = `${percentage.format(result.illumination / 100)} از قرص ماه روشن است`;
    drawMoon(canvas, result.waxing, result.illumination);
    showTimes(rise.value, result.rises, timeFormatter);
    showTimes(set.value, result.sets, timeFormatter);
    const day = element("time", date.value);
    day.dateTime = date.value;
    day.dir = "ltr";
    localTime.replaceChildren(day, element("span", `به وقت ${city.label}`));
    feedback.textContent = "";
    report.hidden = false;
    if (announce) status.textContent = `فاز ماه در ${city.label}: ${phase}`;
  }

  select.addEventListener("change", () => {
    const wasToday = date.value === todayAt(city.timeZone);
    city = cities.find(({ id }) => id === select.value) ?? cities[0];
    if (wasToday) date.value = todayAt(city.timeZone);
    saveCity(city);
    update(true);
  });
  date.addEventListener("change", () => update(true));

  const panel = element("section", null, "panel moon-panel");
  panel.append(fields, report, feedback, status, method);
  root.append(panel);
  update();
}
