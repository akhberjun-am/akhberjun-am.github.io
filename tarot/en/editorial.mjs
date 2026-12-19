import { cards } from "./tarot-data.mjs";
import { articles, faqs, guideTopics } from "./editorial-data.mjs";

const cardGroups = [
  ["major", "Major Arcana cards", "✦"],
  ["cups", "Cups", "♧"],
  ["wands", "Wands", "✧"],
  ["swords", "Swords", "♢"],
  ["pentacles", "Pentacles", "○"],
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
    title.append(link(entry.title, `/tarot/en/${page}/?${address}`, "editorial-link"));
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
  content.append(links([...(topic.links ?? []), ["All guide topics", "/tarot/en/guide/"]]));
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
  content.append(links([entry.link, ["All articles", "/tarot/en/news/"]]));
  root.append(content);
}

function renderHistory(root) {
  const deck = panel("From card games to symbolic readings", [
    "Among the earliest known tarot decks are illustrated cards from 15th-century Italy. These sets combined four suits, Cups, Swords, Wands and Pentacles, with illustrated trumps and a Fool.",
    "Tarot was a card game at the time. Its use for readings developed later, and the interpretation of the images grew across different methods and decks.",
  ]);
  deck.append(link("Historical source: The Metropolitan Museum of Art", "https://www.metmuseum.org/it/perspectives/tarot-2", "editorial-link"));
  const use = panel("The modern deck", [
    "Today's standard deck has 22 Major Arcana cards and 56 Minor Arcana cards. Browse the suits in the Love Tarot library and try different spreads.",
  ]);
  use.append(links([["Explore the deck", "/tarot/en/cards/"], ["Open the guide", "/tarot/en/guide/"]]));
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
  const content = panel("Love Tarot", [
    "Love Tarot offers symbolic card readings and traditional readings. Start with one card about love, explore a daily reading or try a multi-card spread for a specific subject.",
    "These readings are a chance to reflect on feelings and have some fun. The results are generated in your browser using writing created for this site.",
  ]);
  content.append(links([["Start Love Tarot", "/tarot/en/"], ["How to use the site", "/tarot/en/guide/"], ["My notes", "/tarot/en/feedback/"]]));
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
      status.textContent = `“${title}” selected for this browser.`;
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
  const options = panel("Card designs", ["Choose how face-down cards will look in this browser."]);
  options.append(...settings(ctx, "deckStyle", "ornate", [
    ["ornate", "Illuminated", "A rose border with gold symbols."],
    ["classic", "Classic", "A clean frame with a simple central symbol."],
  ]));
  root.append(options);

  const localLinks = element("nav", undefined, "toolbar");
  localLinks.setAttribute("aria-label", "Card groups");
  cardGroups.forEach(([id, title]) => localLinks.append(link(title, `#${id}`)));
  const glossary = panel("78-card glossary", ["Open any card to read a short interpretation."]);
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
  const content = panel("Site Theme", ["Choose your colors. The change takes effect immediately."]);
  content.append(...settings(ctx, "theme", "midnight", [
    ["midnight", "Midnight", "A dark background with roses and warm accents."],
    ["dawn", "Dawn", "A light background with pink and burgundy."],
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
