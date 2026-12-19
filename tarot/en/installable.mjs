const appReadings = [
  { id: "love", title: "Love Tarot", summary: "One card to reflect on a relationship or a new connection.", href: "/tarot/en/" },
  { id: "today", title: "Daily Reading", summary: "One daily message for a moment of reflection.", href: "/tarot/en/daily/" },
  { id: "general", title: "Tarot Guidance", summary: "Three cards for the situation, the obstacle and a way forward.", href: "/tarot/en/advanced/?mode=general" },
  { id: "timeline", title: "Past, Present and Future", summary: "Past, present and future in a three-card spread.", href: "/tarot/en/advanced/?mode=timeline" },
  { id: "career", title: "Career Tarot", summary: "Questions about work, opportunities and your next step.", href: "/tarot/en/advanced/?mode=career" },
  { id: "celtic", title: "Celtic Cross", summary: "Ten cards for a look at one subject from different angles.", href: "/tarot/en/advanced/?mode=celtic" },
  { id: "star", title: "Birth Month Reflection", summary: "A symbolic reading based on one of the twelve Persian birth months.", href: "/tarot/en/astrology/" },
  { id: "coffee", title: "Virtual Coffee Cup", summary: "Reveal one of the prepared symbols and its short interpretation.", href: "/tarot/en/coffee/" },
  { id: "colors", title: "Color Choice Game", summary: "Two rounds of color choices and a result for fun.", href: "/tarot/en/colors/" },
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
    if (path === "/tarot/en/app" || path === "/tarot/en/app/" || path === "/tarot/en/app/index.html") {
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

  const title = makeElement("h2", "Love Tarot on your Home Screen");
  const description = makeElement("p", "Add Love Tarot to your Home Screen to open the website directly from its icon.");
  const actions = makeElement("div", null, "toolbar");
  const installButton = makeElement("button", "Install web app", "button");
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
    makeElement("p", "Open the site in Chrome. Tap the three-dot menu and select “Install app” or “Add to Home screen.”"),
    makeElement("h3", "iPhone"),
    makeElement("p", "Open the site in Safari. In the Share menu, choose “Add to Home Screen.”"),
    makeElement("p", "A native Android app is on the roadmap.", "muted"),
  );

  function refresh() {
    installButton.hidden = installed || !installPrompt;
    actions.hidden = installButton.hidden;
    if (installed) showStatus("Love Tarot is installed on this device or open in its own window.");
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
        showStatus("Installation accepted.");
      } else if (!installed) {
        showStatus("You can also add Love Tarot from your browser menu.");
      }
    } catch {
      if (!installed) showStatus("Open your browser menu and choose “Add to Home Screen.”");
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
  const title = makeElement("h2", "Readings for your phone");
  const choices = makeElement("div", null, "choice-grid");
  for (const reading of appReadings) {
    const link = makeLink(reading.title, `/tarot/en/app/?mode=${reading.id}`);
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
    actions.append(makeLink("Open reading", reading.href), makeLink("All mobile options", "/tarot/en/app/"));
    detail.append(makeElement("h2", reading.title), makeElement("p", reading.summary), actions);
    root.append(detail);
  } else {
    root.append(installPanel(), readingsPanel());
  }
  return true;
}
