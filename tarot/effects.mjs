import { getPreference, setPreference } from "./state.mjs";

export function setupEffects() {
  const control = document.querySelector("[data-motion-toggle]");
  if (!control) return;
  const devicePreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  function apply() {
    const enabled = !devicePreference.matches && getPreference("visualMotion", true) !== false;
    document.documentElement.dataset.motion = enabled ? "on" : "off";
    control.setAttribute("aria-pressed", String(enabled));
    control.title = enabled ? "خاموش کردن جلوه‌های حرکتی" : "روشن کردن جلوه‌های حرکتی";
    control.disabled = devicePreference.matches;
    if (control.disabled) control.title = "دستگاه روی کاهش حرکت تنظیم شده است";
    document.dispatchEvent(new Event("effects:change"));
  }

  control.addEventListener("click", () => {
    setPreference("visualMotion", getPreference("visualMotion", true) === false);
    apply();
  });
  devicePreference.addEventListener("change", apply);
  window.addEventListener("storage", apply);
  apply();
  control.hidden = false;
}
