const initialised = new WeakSet();

export function setupMobileMenu() {
  const toggle = document.querySelector("[data-mobile-menu-toggle]");
  if (!toggle || initialised.has(toggle)) return;

  const navigation = document.getElementById(toggle.getAttribute("aria-controls"));
  const header = toggle.closest(".header-inner");
  if (!navigation || !header) return;

  const mobile = window.matchMedia("(max-width: 49rem)");
  let open = false;

  function render() {
    toggle.hidden = !mobile.matches;
    navigation.hidden = mobile.matches && !open;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Փակել ընտրացանկը" : "Բացել ընտրացանկը");
  }

  function close(restoreFocus = false) {
    if (!open) return;
    open = false;
    render();
    if (restoreFocus) toggle.focus({ preventScroll: true });
  }

  function syncViewport() {
    const active = document.activeElement;
    open = false;
    render();

    if (mobile.matches && navigation.contains(active)) {
      toggle.focus({ preventScroll: true });
    } else if (!mobile.matches && active === toggle) {
      navigation.querySelector("a[href]")?.focus({ preventScroll: true });
    }
  }

  function dismissOutside(event) {
    if (!toggle.contains(event.target) && !navigation.contains(event.target)) close();
  }

  toggle.addEventListener("click", () => {
    if (!mobile.matches) return;
    open = !open;
    render();
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a[href]")) close(navigation.contains(document.activeElement));
  });

  document.addEventListener("click", dismissOutside);
  document.addEventListener("focusin", dismissOutside);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !open || event.defaultPrevented) return;
    event.preventDefault();
    close(true);
  });
  mobile.addEventListener("change", syncViewport);

  initialised.add(toggle);
  header.dataset.mobileNav = "";
  syncViewport();
}
