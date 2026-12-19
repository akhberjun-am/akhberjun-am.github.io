const appReadings = [
  { id: "love", title: "فال عشق", summary: "یک کارت برای فکر کردن به رابطه یا آشنایی تازه.", href: "/tarot/" },
  { id: "today", title: "فال روزانه", summary: "پیام روز برای کمی مکث و تأمل.", href: "/tarot/daily/" },
  { id: "general", title: "تاروت راهنما", summary: "سه کارت برای موقعیت فعلی، مانع و مسیر پیشنهادی.", href: "/tarot/advanced/?mode=general" },
  { id: "timeline", title: "تاروت زمان", summary: "گذشته، حال و آینده در یک چیدمان سه‌کارتی.", href: "/tarot/advanced/?mode=timeline" },
  { id: "career", title: "تاروت کار و روزی", summary: "چند پرسش دربارهٔ کار، فرصت‌ها و قدم بعدی.", href: "/tarot/advanced/?mode=career" },
  { id: "celtic", title: "تاروت سلتیک", summary: "چیدمان ده‌کارتی برای دیدن زوایای مختلف یک موضوع.", href: "/tarot/advanced/?mode=celtic" },
  { id: "star", title: "خوانش ماه تولد", summary: "خوانش نمادین براساس یکی از دوازده ماه شمسی.", href: "/tarot/astrology/" },
  { id: "coffee", title: "فنجان مجازی", summary: "یکی از نمادهای آماده و برداشت کوتاهش را ببین.", href: "/tarot/coffee/" },
  { id: "colors", title: "بازی انتخاب رنگ‌ها", summary: "دو دور انتخاب رنگ و نتیجه‌ای برای سرگرمی.", href: "/tarot/colors/" },
];

let listenersRegistered = false;
let installPrompt;
let installed = false;
const installChanges = new EventTarget();

function updateInstallState() {
  installChanges.dispatchEvent(new Event("change"));
}

export function setupInstall() {
  if (listenersRegistered) return;
  listenersRegistered = true;
  installed = Boolean(window.matchMedia?.("(display-mode: standalone)")?.matches || navigator.standalone);

  window.addEventListener("beforeinstallprompt", (event) => {
    if (typeof event.prompt !== "function") return;
    const path = window.location.pathname;
    if (path === "/tarot/app" || path === "/tarot/app/" || path === "/tarot/app/index.html") {
      event.preventDefault();
    }
    installPrompt = event;
    updateInstallState();
  });

  window.addEventListener("appinstalled", () => {
    installed = true;
    installPrompt = undefined;
    updateInstallState();
  });
}

function makeElement(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function makeLink(text, href, className = "button") {
  const link = makeElement("a", text, className);
  link.href = href;
  return link;
}

function installPanel() {
  const panel = makeElement("section", null, "panel");
  const icon = makeElement("img");
  icon.src = "/tarot/assets/app-icon-192.png";
  icon.width = 64;
  icon.height = 64;
  icon.alt = "";

  const title = makeElement("h2", "فال عشق روی صفحهٔ اصلی گوشی");
  const description = makeElement("p", "با افزودن فال عشق به صفحهٔ اصلی، مستقیم از آیکن گوشی به نسخهٔ وب می‌رسی.");
  const actions = makeElement("div", null, "toolbar");
  const installButton = makeElement("button", "نصب نسخهٔ وب", "button");
  installButton.type = "button";
  installButton.hidden = true;
  actions.append(installButton);

  const status = makeElement("p", null, "muted");
  status.setAttribute("role", "status");
  status.hidden = true;
  function showStatus(message) {
    status.textContent = message;
    status.hidden = !message;
  }

  const instructions = makeElement("section");
  instructions.append(
    makeElement("h3", "اندروید"),
    makeElement("p", "سایت را در Chrome باز کن. در منوی سه‌نقطه، «نصب برنامه» یا «افزودن به صفحهٔ اصلی» را بزن."),
    makeElement("h3", "آیفون"),
    makeElement("p", "سایت را در Safari باز کن. از منوی اشتراک‌گذاری، «افزودن به صفحهٔ اصلی» را انتخاب کن."),
    makeElement("p", "نسخهٔ مستقل اندروید در نقشهٔ راه است.", "muted"),
  );

  function refresh() {
    installButton.hidden = installed || !installPrompt;
    actions.hidden = installButton.hidden;
    if (installed) showStatus("فال عشق در پنجرهٔ مستقل باز است یا روی این دستگاه نصب شده.");
  }

  installChanges.addEventListener("change", refresh);
  refresh();

  installButton.addEventListener("click", async () => {
    const prompt = installPrompt;
    if (!prompt) return;
    installPrompt = undefined;
    installButton.disabled = true;
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice?.outcome === "accepted") {
        showStatus("درخواست نصب پذیرفته شد.");
      } else if (!installed) {
        showStatus("برای افزودن فال عشق، می‌توانی از منوی مرورگر هم استفاده کنی.");
      }
    } catch {
      if (!installed) showStatus("گزینهٔ افزودن به صفحهٔ اصلی را از منوی مرورگر باز کن.");
    } finally {
      installButton.disabled = false;
      refresh();
    }
  });

  panel.append(icon, title, description, actions, status, instructions);
  return panel;
}

function readingsPanel() {
  const panel = makeElement("section", null, "panel");
  const title = makeElement("h2", "فال‌هایی که روی گوشی باز می‌شوند");
  const choices = makeElement("div", null, "choice-grid");
  for (const reading of appReadings) {
    const link = makeLink(reading.title, "/tarot/app/?mode=" + reading.id);
    choices.append(link);
  }
  panel.append(title, choices);
  return panel;
}

export function renderApp(page, root) {
  if (page !== "app") return false;
  setupInstall();

  const mode = new URLSearchParams(window.location.search).get("mode");
  const reading = appReadings.find(({ id }) => id === mode);
  if (reading) {
    const detail = makeElement("section", null, "panel");
    const actions = makeElement("div", null, "toolbar");
    actions.append(makeLink("باز کردن فال", reading.href), makeLink("همهٔ گزینه‌های گوشی", "/tarot/app/"));
    detail.append(makeElement("h2", reading.title), makeElement("p", reading.summary), actions);
    root.append(detail);
  } else {
    root.append(installPanel(), readingsPanel());
  }
  return true;
}
