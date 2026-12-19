import { cards } from "./tarot-data.mjs";
import { articles, faqs, guideTopics } from "./editorial-data.mjs";

const cardGroups = [
  ["major", "کارت‌های کبیر", "✦"],
  ["cups", "جام‌ها", "♧"],
  ["wands", "چوب‌دست‌ها", "✧"],
  ["swords", "شمشیرها", "♢"],
  ["pentacles", "سکه‌ها", "○"],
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
    title.append(link(entry.title, `/tarot/${page}/?${address}`, "editorial-link"));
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
  content.append(links([...(topic.links ?? []), ["همهٔ موضوع‌های راهنما", "/tarot/guide/"]]));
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
  content.append(links([entry.link, ["همهٔ خواندنی‌ها", "/tarot/news/"]]));
  root.append(content);
}

function renderHistory(root) {
  const deck = panel("از بازی ورق تا خوانش نمادین", [
    "از قدیمی‌ترین نمونه‌های شناخته‌شدهٔ تاروت، کارت‌های مصور ایتالیای سدهٔ پانزدهم به جا مانده‌اند. در این مجموعه‌ها چهار خالِ جام، شمشیر، چوب‌دست و سکه در کنار کارت‌های تصویری و کارت ابله قرار می‌گرفتند.",
    "تاروت در آن دوره یک بازی ورق بود. کاربرد کارت‌ها برای تعبیر و فال در دوره‌های بعد شکل گرفت و برداشت از تصویرها در میان روش‌ها و دسته‌های مختلف گسترش پیدا کرد.",
  ]);
  deck.append(link("منبع تاریخی، موزهٔ متروپولیتن", "https://www.metmuseum.org/it/perspectives/tarot-2", "editorial-link"));
  const use = panel("آشنایی با دستهٔ امروزی", [
    "در دستهٔ رایج امروزی، ۲۲ کارت کبیر کنار ۵۶ کارت صغیر قرار می‌گیرند. در فال عشق می‌توانی این گروه‌ها را در واژه‌نامهٔ کارت‌ها ببینی و خوانش‌ها را در چند چیدمان امتحان کنی.",
  ]);
  use.append(links([["دیدن دستهٔ کارت‌ها", "/tarot/cards/"], ["رفتن به راهنما", "/tarot/guide/"]]));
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
  const content = panel("فال عشق", [
    "فال عشق یک سایت فارسی برای خوانش نمادین کارت‌ها و فال‌های سنتی است. می‌توانی از یک کارت عاشقانه شروع کنی، با تعبیرهای روزانه آشنا شوی یا برای یک موضوع از چیدمان چندکارتی استفاده کنی.",
    "خوانش‌ها فرصتی برای سرگرمی و مرور احساس‌ها هستند. نتیجه‌ها بر اساس متن‌های طراحی‌شده برای این تجربه در مرورگرت ساخته می‌شوند.",
  ]);
  content.append(links([["شروع فال عشق", "/tarot/"], ["راهنمای استفاده", "/tarot/guide/"], ["یادداشت‌های من", "/tarot/feedback/"]]));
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
      status.textContent = `«${title}» برای این مرورگر انتخاب شد.`;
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
  const options = panel("طرح کارت‌ها", ["طرح کارت‌های روبسته را برای همین مرورگر انتخاب کن."]);
  options.append(...settings(ctx, "deckStyle", "ornate", [
    ["ornate", "تذهیب", "حاشیهٔ رز با نشانه‌های طلایی."],
    ["classic", "کلاسیک", "قاب ساده و نشان مرکزی خوانا."],
  ]));
  root.append(options);

  const localLinks = element("nav", undefined, "toolbar");
  localLinks.setAttribute("aria-label", "گروه‌های دستهٔ کارت");
  cardGroups.forEach(([id, title]) => localLinks.append(link(title, `#${id}`)));
  const glossary = panel("واژه‌نامهٔ ۷۸ کارت", ["برای خواندن تعبیر کوتاه، نام یک کارت را باز کن."]);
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
  const content = panel("پوستهٔ سایت", ["رنگ‌بندی دلخواهت را انتخاب کن. تغییر فوراً اعمال می‌شود."]);
  content.append(...settings(ctx, "theme", "midnight", [
    ["midnight", "نیمه‌شب", "زمینهٔ تیره با رز و رنگ‌های گرم."],
    ["dawn", "سپیده", "زمینهٔ روشن با رنگ‌های صورتی و شرابی."],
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
