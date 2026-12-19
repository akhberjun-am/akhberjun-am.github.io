const appReadings = [
  { id: "love", title: "Սիրո Տարո", summary: "Մեկ քարտ՝ հարաբերության կամ նոր ծանոթության մասին մտածելու համար։", href: "/tarot/hy/" },
  { id: "today", title: "Օրվա ուղերձ", summary: "Օրվա ուղերձ՝ մի պահ կանգ առնելու ու մտածելու համար։", href: "/tarot/hy/daily/" },
  { id: "general", title: "Ուղղություն ցույց տվող Տարո", summary: "Երեք քարտ՝ իրավիճակի, խոչընդոտի ու հաջորդ առաջարկվող քայլի մասին։", href: "/tarot/hy/advanced/?mode=general" },
  { id: "timeline", title: "Ժամանակի Տարո", summary: "Անցյալ, ներկա և ապագա՝ երեք քարտով։", href: "/tarot/hy/advanced/?mode=timeline" },
  { id: "career", title: "Աշխատանքի ու վաստակի Տարո", summary: "Մի քանի հարց՝ աշխատանքի, հնարավորությունների ու հաջորդ քայլի մասին։", href: "/tarot/hy/advanced/?mode=career" },
  { id: "celtic", title: "Կելտական խաչ", summary: "Տասը քարտ՝ նույն թեման տարբեր կողմերից դիտելու համար։", href: "/tarot/hy/advanced/?mode=celtic" },
  { id: "star", title: "Ծննդյան ամսվա ընթերցում", summary: "Խորհրդանշական ընթերցում՝ ըստ պարսկական օրացույցի 12 ամիսներից մեկի։", href: "/tarot/hy/astrology/" },
  { id: "coffee", title: "Սուրճի վիրտուալ բաժակ", summary: "Դիտիր պատրաստի խորհրդանիշներից մեկը և կարդա դրա կարճ մեկնաբանությունը։", href: "/tarot/hy/coffee/" },
  { id: "colors", title: "Գույների ընտրության խաղ", summary: "Գույների ընտրության երկու փուլ և խաղային արդյունք։", href: "/tarot/hy/colors/" },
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
    if (path === "/tarot/hy/app" || path === "/tarot/hy/app/" || path === "/tarot/hy/app/index.html") {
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

  const title = makeElement("h2", "Սիրո Տարոն հեռախոսի գլխավոր էկրանին");
  const description = makeElement("p", "Ավելացրու Սիրո Տարոն գլխավոր էկրանին և բացիր կայքը անմիջապես հեռախոսի պատկերակից։");
  const actions = makeElement("div", null, "toolbar");
  const installButton = makeElement("button", "Տեղադրել վեբ տարբերակը", "button");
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
    makeElement("p", "Բացիր կայքը Chrome-ում։ Երեք կետի ընտրացանկում սեղմիր «Տեղադրել հավելվածը» կամ «Ավելացնել գլխավոր էկրանին»։"),
    makeElement("h3", "iPhone"),
    makeElement("p", "Բացիր կայքը Safari-ում։ Համօգտագործման ընտրացանկից ընտրիր «Ավելացնել գլխավոր էկրանին»։"),
    makeElement("p", "Android-ի առանձին հավելվածը զարգացման ծրագրում է։", "muted"),
  );

  function refresh() {
    installButton.hidden = installed || !installPrompt;
    actions.hidden = installButton.hidden;
    if (installed) showStatus("Սիրո Տարոն բաց է առանձին պատուհանում կամ տեղադրված է այս սարքում։");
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
        showStatus("Տեղադրման հարցումն ընդունվեց։");
      } else if (!installed) {
        showStatus("Սիրո Տարոն կարող ես ավելացնել նաև բրաուզերի ընտրացանկից։");
      }
    } catch {
      if (!installed) showStatus("Բրաուզերի ընտրացանկում ընտրիր «Ավելացնել գլխավոր էկրանին»։");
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
  const title = makeElement("h2", "Ընթերցումներ հեռախոսի համար");
  const choices = makeElement("div", null, "choice-grid");
  for (const reading of appReadings) {
    const link = makeLink(reading.title, `/tarot/hy/app/?mode=${reading.id}`);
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
    actions.append(makeLink("Բացել ընթերցումը", reading.href), makeLink("Հեռախոսի բոլոր տարբերակները", "/tarot/hy/app/"));
    detail.append(makeElement("h2", reading.title), makeElement("p", reading.summary), actions);
    root.append(detail);
  } else {
    root.append(installPanel(), readingsPanel());
  }
  return true;
}
