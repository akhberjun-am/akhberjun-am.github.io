export function setupExperienceNav() {
  const language = document.querySelector(".language-menu");
  if (language) setupLanguages(language);
  const catalog = document.querySelector("#site-catalog");
  if (catalog && typeof catalog.showModal === "function") setupCatalog(catalog);
}

function setupLanguages(menu) {
  const trigger = menu.querySelector("summary");
  for (const link of menu.querySelectorAll("[data-language-option]")) {
    if (link.dataset.languageOption === document.documentElement.lang) link.setAttribute("aria-current", "page");
    const destination = new URL(link.href);
    destination.search = location.search;
    destination.hash = location.hash;
    link.href = destination.href;
  }

  document.addEventListener("click", (event) => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
  menu.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !menu.open) return;
    event.preventDefault();
    menu.open = false;
    trigger.focus();
  });
}

function setupCatalog(dialog) {
  const category = dialog.querySelector(".catalog-category");
  const groups = [...dialog.querySelectorAll("[data-catalog-group]")];
  let opener;

  function showGroup() {
    for (const group of groups) group.hidden = group.dataset.catalogGroup !== category.value;
  }

  category.addEventListener("change", showGroup);
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    document.documentElement.classList.remove("catalog-open");
    const target = opener?.getClientRects().length ? opener : document.querySelector("[data-mobile-menu-toggle]:not([hidden])");
    target?.focus({ preventScroll: true });
  });

  for (const link of document.querySelectorAll("[data-open-catalog]")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      opener = link;
      showGroup();
      dialog.showModal();
      document.documentElement.classList.add("catalog-open");
      category.focus();
    });
  }
}
