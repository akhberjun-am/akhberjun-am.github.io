import { context, setupShell } from "./state.mjs";
import { setupInstall } from "./installable.mjs";
import { setupExperienceNav } from "./experience-nav.mjs";
import { setupMobileMenu } from "./mobile-menu.mjs";
import { setupEffects } from "./effects.mjs";
import { setupMagicSky } from "./magic-sky.mjs";
import { setupCollectionMotion } from "./collection-motion.mjs";

setupShell();
setupMobileMenu();
setupExperienceNav();
setupInstall();
setupEffects();
setupMagicSky();
setupCollectionMotion();

const page = document.documentElement.dataset.route;
const root = document.querySelector("#tool-root");
const features = new Map([
  ...["kabir", "universal", "yesno", "saghir"].map((id) => [id, loadTarot]),
  ...["hafez", "daily", "coffee", "astrology", "year", "quran", "colors"].map((id) => [id, loadTraditional]),
  ...["advanced", "account", "feedback"].map((id) => [id, loadAdvanced]),
  ...["guide", "news", "history", "faq", "about", "cards", "themes"].map((id) => [id, loadEditorial]),
  ["app", loadApp],
  ["sky", loadMoon],
]);

if (features.has(page)) {
  const loading = root.querySelector(".suite-loading");
  if (loading) loading.hidden = false;
  try {
    const render = await features.get(page)();
    render(page, root, context);
  } catch (error) {
    console.error(error);
    const message = document.createElement("p");
    message.className = "panel";
    message.setAttribute("role", "alert");
    message.textContent = "This section couldn't load. Try opening the page again.";
    root.replaceChildren(message);
  } finally {
    loading?.remove();
  }
}

async function loadTarot() {
  return (await import("./tarot-tools.mjs")).renderTarot;
}

async function loadTraditional() {
  return (await import("./traditional-tools.mjs")).renderTraditional;
}

async function loadAdvanced() {
  return (await import("./advanced-tools.mjs")).renderAdvanced;
}

async function loadEditorial() {
  return (await import("./editorial.mjs")).renderEditorial;
}

async function loadApp() {
  return (await import("./installable.mjs")).renderApp;
}

async function loadMoon() {
  const { renderMoon } = await import("./moon-tools.mjs");
  return (_page, panel) => renderMoon(panel);
}
