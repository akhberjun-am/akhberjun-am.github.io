const appReadings = [
  { id: "love", title: "Таро любви", summary: "Одна карта для размышления об отношениях или новом знакомстве.", href: "/tarot/ru/" },
  { id: "today", title: "Карта дня", summary: "Ежедневное послание для короткой паузы и размышлений.", href: "/tarot/ru/daily/" },
  { id: "general", title: "Таро-подсказка", summary: "Три карты о текущей ситуации, препятствии и возможном пути.", href: "/tarot/ru/advanced/?mode=general" },
  { id: "timeline", title: "Таро времени", summary: "Прошлое, настоящее и будущее в раскладе из трёх карт.", href: "/tarot/ru/advanced/?mode=timeline" },
  { id: "career", title: "Таро работы и достатка", summary: "Вопросы о работе, возможностях и следующем шаге.", href: "/tarot/ru/advanced/?mode=career" },
  { id: "celtic", title: "Кельтский крест", summary: "Десять карт помогают рассмотреть одну тему с разных сторон.", href: "/tarot/ru/advanced/?mode=celtic" },
  { id: "star", title: "Тема месяца рождения", summary: "Символическое толкование по одному из двенадцати месяцев солнечного календаря.", href: "/tarot/ru/astrology/" },
  { id: "coffee", title: "Виртуальная чашка кофе", summary: "Посмотри один из готовых символов и его краткое толкование.", href: "/tarot/ru/coffee/" },
  { id: "colors", title: "Игра с выбором цветов", summary: "Два этапа выбора цветов и результат для развлечения.", href: "/tarot/ru/colors/" },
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
    if (path === "/tarot/ru/app" || path === "/tarot/ru/app/" || path === "/tarot/ru/app/index.html") {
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

  const title = makeElement("h2", "«Таро любви» на главном экране");
  const description = makeElement("p", "Добавь «Таро любви» на главный экран, чтобы открывать веб-версию с иконки телефона.");
  const actions = makeElement("div", null, "toolbar");
  const installButton = makeElement("button", "Установить веб-версию", "button");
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
    makeElement("h3", "Android"),
    makeElement("p", "Открой сайт в Chrome. В меню с тремя точками выбери «Установить приложение» или «Добавить на главный экран»."),
    makeElement("h3", "iPhone"),
    makeElement("p", "Открой сайт в Safari. В меню «Поделиться» выбери «На экран „Домой“»."),
    makeElement("p", "Отдельное приложение для Android есть в плане развития.", "muted"),
  );

  function refresh() {
    installButton.hidden = installed || !installPrompt;
    actions.hidden = installButton.hidden;
    if (installed) showStatus("«Таро любви» открыто в отдельном окне или установлено на этом устройстве.");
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
        showStatus("Запрос на установку принят.");
      } else if (!installed) {
        showStatus("Добавить «Таро любви» можно и через меню браузера.");
      }
    } catch {
      if (!installed) showStatus("Открой в меню браузера пункт добавления на главный экран.");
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
  const title = makeElement("h2", "Гадания для телефона");
  const choices = makeElement("div", null, "choice-grid");
  for (const reading of appReadings) {
    const link = makeLink(reading.title, `/tarot/ru/app/?mode=${reading.id}`);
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
    actions.append(makeLink("Открыть расклад", reading.href), makeLink("Все варианты для телефона", "/tarot/ru/app/"));
    detail.append(makeElement("h2", reading.title), makeElement("p", reading.summary), actions);
    root.append(detail);
  } else {
    root.append(installPanel(), readingsPanel());
  }
  return true;
}
