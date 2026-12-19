const prefix = "fal-e-eshgh:v2:";
const fallbackStorage = new Map();

export function getPreference(key, fallback) {
  if (fallbackStorage.has(key)) return fallbackStorage.get(key);
  try {
    const saved = localStorage.getItem(prefix + key);
    return saved === null ? fallback : JSON.parse(saved);
  } catch {
    return fallback;
  }
}

export function setPreference(key, value) {
  fallbackStorage.set(key, value);
  try {
    localStorage.setItem(prefix + key, JSON.stringify(value));
  } catch {
    // The current tab can continue when the browser has disabled storage.
  }

  if (key === "theme" || key === "deckStyle") applyAppearance();
}

function applyAppearance() {
  const theme = getPreference("theme", "midnight");
  const deckStyle = getPreference("deckStyle", "ornate");
  document.documentElement.dataset.theme = theme === "dawn" ? "dawn" : "midnight";
  document.documentElement.dataset.deckStyle = deckStyle === "classic" ? "classic" : "ornate";
}

export function history() {
  const saved = getPreference("readings", []);
  return Array.isArray(saved) ? saved.filter(isReading) : [];
}

function isReading(entry) {
  return entry && typeof entry.id === "string" && typeof entry.title === "string" &&
    typeof entry.text === "string" && typeof entry.createdAt === "string";
}

export function record({ title, text, source }) {
  if (typeof title !== "string" || typeof text !== "string" || !title.trim() || !text.trim()) return;

  const entries = history();
  const previous = entries[0];
  if (previous?.title === title && previous?.text === text && previous?.source === source) return;

  const createdAt = new Date().toISOString();
  const id = typeof globalThis.crypto?.randomUUID === "function"
    ? globalThis.crypto.randomUUID()
    : createdAt + "-" + Math.random().toString(36).slice(2);
  const item = { id, title: title.slice(0, 150), text: text.slice(0, 7000), source, createdAt };
  setPreference("readings", [item, ...entries].slice(0, 60));
}

export function removeRecord(id) {
  setPreference("readings", history().filter((entry) => entry.id !== id));
}

export function setupShell() {
  applyAppearance();
  window.addEventListener("storage", (event) => {
    if (event.key === null) {
      fallbackStorage.clear();
      applyAppearance();
    } else if (event.key.startsWith(prefix)) {
      fallbackStorage.delete(event.key.slice(prefix.length));
      applyAppearance();
    }
  });
}

export const context = { getPreference, setPreference, history, record, removeRecord };
