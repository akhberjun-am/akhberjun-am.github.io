const initialized = new WeakSet();
const selection = ".deck-button.is-selected, .deck-button.chosen";
const resultBox = ".result-box:not(.history-entry)";
const glowClass = "collection-result-glow";

export function setupCollectionMotion(root = document) {
  if (initialized.has(root)) return;
  initialized.add(root);

  const page = root.ownerDocument ?? root;
  const view = page.defaultView;
  const preference = view?.matchMedia("(prefers-reduced-motion: reduce)");
  if (!view || !preference) return;
  const canMove = () => !preference.matches && !page.hidden && page.documentElement.dataset.motion !== "off";

  revealOnScroll(root, view, canMove);
  const tool = root.matches?.(".tool-root") ? root : root.querySelector(".tool-root");
  if (tool && view.MutationObserver) watchTool(tool, page, view, canMove);
}

function revealOnScroll(root, view, canMove) {
  if (!view.IntersectionObserver) return;
  const items = root.querySelectorAll(
    ".directory-heading, .section-group > header, .directory-item, .page-intro .page-icon, .page-intro h1, .page-intro p",
  );
  if (!items.length) return;

  const observer = new view.IntersectionObserver((entries) => {
    let step = 0;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!canMove()) continue;
      entry.target.style.setProperty("--collection-delay", `${Math.min(step, 5) * 32}ms`);
      entry.target.dataset.collectionEnter = "";
      step += 1;
    }
  }, { threshold: .12 });

  for (const item of items) observer.observe(item);
}

function watchTool(tool, page, view, canMove) {
  const observer = new view.MutationObserver((mutations) => {
    if (!canMove()) return;
    const results = new Set();
    const cards = new Set();

    for (const mutation of mutations) {
      const target = mutation.target;
      if (mutation.attributeName === "class" && target.matches(selection)) cards.add(target);
      if (mutation.attributeName === "hidden" && target.matches(resultBox)) results.add(target);
      if (mutation.type !== "childList") continue;

      for (const added of mutation.addedNodes) {
        if (added.nodeType !== 1 || added.classList.contains(glowClass)) continue;
        if (target.matches(resultBox)) results.add(target);
        if (added.matches(resultBox)) results.add(added);
        for (const result of added.querySelectorAll(resultBox)) results.add(result);
      }
    }

    for (const card of cards) {
      if (isVisibleInTool(card, tool)) card.dataset.collectionChosen = "";
    }

    for (const result of results) {
      if (isVisibleInTool(result, tool)) revealResult(result, page, view);
    }
  });

  observer.observe(tool, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ["hidden", "class"],
  });
}

function isVisibleInTool(element, tool) {
  return tool.contains(element) && !element.closest("[hidden]");
}

function revealResult(result, page, view) {
  result.dataset.collectionResult = "";
  result.querySelector(`:scope > .${glowClass}`)?.remove();

  const glow = page.createElement("span");
  glow.className = glowClass;
  glow.setAttribute("aria-hidden", "true");
  glow.addEventListener("animationend", () => glow.remove(), { once: true });
  result.append(glow);
  page.dispatchEvent(new view.CustomEvent("reading:reveal", { detail: { target: result } }));
}
