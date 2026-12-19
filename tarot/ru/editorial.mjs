import { cards } from "./tarot-data.mjs";
import { articles, faqs, guideTopics } from "./editorial-data.mjs";

const cardGroups = [
  ["major", "Старшие арканы", "✦"],
  ["cups", "Кубки", "♧"],
  ["wands", "Жезлы", "✧"],
  ["swords", "Мечи", "♢"],
  ["pentacles", "Пентакли", "○"],
];

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function link(label, path, className = "button") {
  const node = element("a", label, className);
  node.href = path;
  return node;
}

function panel(title, paragraphs = []) {
  const node = element("section", undefined, "panel");
  if (title) node.append(element("h2", title));
  paragraphs.forEach((paragraph) => node.append(element("p", paragraph)));
  return node;
}

function links(items) {
  const row = element("div", undefined, "toolbar");
  items.forEach(([label, path]) => row.append(link(label, path)));
  return row;
}

function listIndex(page, entries, queryKey) {
  const grid = element("div", undefined, "choice-grid editorial-index");
  entries.forEach((entry) => {
    const tile = element("article", undefined, "panel editorial-tile");
    if (entry.category) tile.append(element("p", entry.category, "badge"));
    const title = element("h2");
    const address = new URLSearchParams({ [queryKey]: entry.id });
    title.append(link(entry.title, `/tarot/ru/${page}/?${address}`, "editorial-link"));
    tile.append(title, element("p", entry.description, "muted"));
    grid.append(tile);
  });
  return grid;
}

function renderGuide(root) {
  const selectedId = new URLSearchParams(location.search).get("topic");
  const topic = guideTopics.find(({ id }) => id === selectedId);
  if (!topic) {
    root.append(listIndex("guide", guideTopics, "topic"));
    return;
  }

  const content = panel(topic.title, [topic.description]);
  topic.sections.forEach(([title, description]) => {
    content.append(element("h3", title), element("p", description));
  });
  content.append(links([...(topic.links ?? []), ["Все темы руководства", "/tarot/ru/guide/"]]));
  root.append(content);
}

function renderNews(root) {
  const selectedId = new URLSearchParams(location.search).get("article");
  const entry = articles.find(({ id }) => id === selectedId);
  if (!entry) {
    root.append(listIndex("news", articles, "article"));
    return;
  }

  const content = panel(entry.title);
  content.append(element("p", entry.category, "badge"));
  entry.paragraphs.forEach((paragraph) => content.append(element("p", paragraph)));
  content.append(links([entry.link, ["Все статьи", "/tarot/ru/news/"]]));
  root.append(content);
}

function renderHistory(root) {
  const deck = panel("От карточной игры до символических раскладов", [
    "Среди старейших известных образцов таро — иллюстрированные карты Италии XV века. В этих колодах четыре масти — кубки, мечи, жезлы и пентакли — соседствовали с фигурными картами и Шутом.",
    "Тогда таро было карточной игрой. Гадание появилось позднее, а толкование образов развивалось в разных колодах и традициях.",
  ]);
  deck.append(link("Исторический источник: Метрополитен-музей", "https://www.metmuseum.org/it/perspectives/tarot-2", "editorial-link"));
  const use = panel("Знакомство с современной колодой", [
    "В обычной современной колоде 22 старших и 56 младших арканов. На сайте их можно посмотреть в библиотеке карт и попробовать в разных раскладах.",
  ]);
  use.append(links([["Открыть колоду", "/tarot/ru/cards/"], ["К руководству", "/tarot/ru/guide/"]]));
  root.append(deck, use);
}

function renderFaq(root) {
  const content = panel();
  faqs.forEach(([question, answer]) => {
    const item = element("details", undefined, "card-result editorial-question");
    item.append(element("summary", question), element("p", answer, "muted"));
    content.append(item);
  });
  root.append(content);
}

function renderAbout(root) {
  const content = panel("Таро любви", [
    "«Таро любви» — сайт символических раскладов и традиционных гаданий. Начни с одной карты на любовь, загляни в послание дня или выбери расклад на несколько карт.",
    "Расклады помогают остановиться и поразмышлять о чувствах. Толкования основаны на авторских текстах и формируются в твоём браузере.",
  ]);
  content.append(links([["Начать любовный расклад", "/tarot/ru/"], ["Как пользоваться", "/tarot/ru/guide/"], ["Мои заметки", "/tarot/ru/feedback/"]]));
  root.append(content);
}

function settings(ctx, key, fallback, options) {
  const row = element("div", undefined, "choice-grid editorial-settings");
  const status = element("p", "", "muted");
  status.setAttribute("role", "status");
  let selected = ctx.getPreference(key, fallback);

  const buttons = options.map(([id, title, description]) => {
    const tile = element("article", undefined, "card-result editorial-option");
    tile.dataset.option = id;
    tile.append(element("h3", title), element("p", description, "muted"));

    const button = element("button", title, "button");
    button.type = "button";
    button.addEventListener("click", () => {
      ctx.setPreference(key, id);
      selected = id;
      updateButtons();
      status.textContent = `В этом браузере выбрано: «${title}».`;
    });
    tile.append(button);
    row.append(tile);
    return [id, title, button];
  });

  function updateButtons() {
    buttons.forEach(([id, title, button]) => {
      const active = id === selected;
      button.classList.toggle("is-selected", active);
      button.setAttribute("aria-pressed", String(active));
      button.textContent = active ? `✓ ${title}` : title;
    });
  }

  updateButtons();
  return [row, status];
}

function renderCards(root, ctx) {
  const options = panel("Дизайн карт", ["Выбери рубашку карт для этого браузера."]);
  options.append(...settings(ctx, "deckStyle", "ornate", [
    ["ornate", "Орнамент", "Розовый кант с золотыми деталями."],
    ["classic", "Классика", "Простая рамка и чёткий центральный символ."],
  ]));
  root.append(options);

  const localLinks = element("nav", undefined, "toolbar");
  localLinks.setAttribute("aria-label", "Разделы колоды");
  cardGroups.forEach(([id, title]) => localLinks.append(link(title, `#${id}`)));
  const glossary = panel("Словарь 78 карт", ["Открой название карты, чтобы прочитать краткое толкование."]);
  glossary.append(localLinks);
  root.append(glossary);

  cardGroups.forEach(([id, title, symbol]) => {
    const group = panel(title);
    group.id = id;
    const cardGrid = element("div", undefined, "choice-grid editorial-card-grid");
    cards.filter((card) => card.group === id).forEach((card) => {
      const item = element("details", undefined, "card-result editorial-card");
      const summary = element("summary");
      const glyph = element("span", card.symbol || symbol, "editorial-card-symbol");
      glyph.setAttribute("aria-hidden", "true");
      summary.append(glyph, element("span", card.name));
      item.append(summary, element("p", card.meaning, "muted"));
      cardGrid.append(item);
    });
    group.append(cardGrid);
    root.append(group);
  });
}

function renderThemes(root, ctx) {
  const content = panel("Оформление", ["Выбери цветовую тему. Она изменится сразу."]);
  content.append(...settings(ctx, "theme", "midnight", [
    ["midnight", "Полночь", "Тёмный фон с розовыми и тёплыми акцентами."],
    ["dawn", "Рассвет", "Светлый фон в розовых и бордовых тонах."],
  ]));
  root.append(content);
}

const renderers = {
  guide: renderGuide,
  news: renderNews,
  history: renderHistory,
  faq: renderFaq,
  about: renderAbout,
  cards: renderCards,
  themes: renderThemes,
};

export function renderEditorial(page, root, ctx) {
  const renderer = renderers[page];
  if (!Object.hasOwn(renderers, page)) return false;
  renderer(root, ctx);
  return true;
}
