import { cards } from "./tarot-data.mjs";
import { articles, faqs, guideTopics } from "./editorial-data.mjs";

const cardGroups = [
  ["major", "Մեծ արկանների քարտերը", "✦"],
  ["cups", "Գավաթների", "♧"],
  ["wands", "Գավազաններ", "✧"],
  ["swords", "Սրերի", "♢"],
  ["pentacles", "Մետաղադրամների", "○"],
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
    title.append(link(entry.title, `/tarot/hy/${page}/?${address}`, "editorial-link"));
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
  content.append(links([...(topic.links ?? []), ["Ուղեցույցի բոլոր թեմաները", "/tarot/hy/guide/"]]));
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
  content.append(links([entry.link, ["Բոլոր հոդվածները", "/tarot/hy/news/"]]));
  root.append(content);
}

function renderHistory(root) {
  const deck = panel("Խաղաքարտերից մինչև խորհրդանշական ընթերցում", [
    "Տարոյի ամենահին հայտնի նմուշներից են 15-րդ դարի Իտալիայի պատկերազարդ քարտերը։ Դրանցում գավաթների, սրերի, գավազանների ու մետաղադրամների չորս խալերը համադրված էին պատկերային քարտերի ու Խենթի քարտի հետ։",
    "Այդ շրջանում Տարոն քարտախաղ էր։ Քարտերը գուշակության ու մեկնաբանության համար սկսեցին օգտագործել ավելի ուշ, իսկ պատկերները տարբեր ձևերով մեկնաբանելն ընդլայնվեց նոր եղանակների ու տրցակների զարգացման հետ։",
  ]);
  deck.append(link("Պատմական աղբյուր՝ Մետրոպոլիտեն թանգարան", "https://www.metmuseum.org/it/perspectives/tarot-2", "editorial-link"));
  const use = panel("Ծանոթացիր ժամանակակից տրցակին", [
    "Այսօրվա տարածված տրցակում Մեծ արկանների 22 քարտին գումարվում է Փոքր արկանների 56 քարտը։ Սիրո Տարոյում կարող ես տեսնել երկու խմբերը քարտերի բառարանում և փորձել տարբեր դասավորություններ։",
  ]);
  use.append(links([["Տեսնել քարտերի տրցակը", "/tarot/hy/cards/"], ["Անցնել ուղեցույցին", "/tarot/hy/guide/"]]));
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
  const content = panel("Սիրո Տարո", [
    "Սիրո Տարոն պարսկերեն ստեղծված կայք է խորհրդանշական ընթերցումների ու ավանդական գուշակությունների համար։ Կարող ես սկսել սիրո մեկ քարտից, կարդալ օրվա ուղերձը կամ մի թեմա ուսումնասիրել մի քանի քարտով։",
    "Ընթերցումները զվարճանալու և սեփական զգացմունքներին անդրադառնալու հնարավորություն են։ Արդյունքները կազմվում են քո բրաուզերում՝ կայքի համար գրված տեքստերից։",
  ]);
  content.append(links([["Սկսել Սիրո Տարոն", "/tarot/hy/"], ["Օգտվելու ուղեցույց", "/tarot/hy/guide/"], ["Իմ նշումները", "/tarot/hy/feedback/"]]));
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
      status.textContent = `Այս բրաուզերի համար ընտրվեց «${title}»։`;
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
  const options = panel("Քարտերի ձևավորումը", ["Ընտրիր քարտերի հակառակ կողմի ձևավորումն այս բրաուզերի համար։"]);
  options.append(...settings(ctx, "deckStyle", "ornate", [
    ["ornate", "Ոսկեզարդ", "Վարդերի եզրազարդ ու ոսկեգույն նշաններ։"],
    ["classic", "Դասական", "Պարզ շրջանակ ու ընթեռնելի կենտրոնական նշան։"],
  ]));
  root.append(options);

  const localLinks = element("nav", undefined, "toolbar");
  localLinks.setAttribute("aria-label", "Տրցակի խմբերը");
  cardGroups.forEach(([id, title]) => localLinks.append(link(title, `#${id}`)));
  const glossary = panel("78 քարտի բառարան", ["Կարճ մեկնաբանության համար բացիր քարտի անունը։"]);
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
  const content = panel("Կայքի տեսքը", ["Ընտրիր ուզածդ գույները։ Փոփոխությունը կերևա անմիջապես։"]);
  content.append(...settings(ctx, "theme", "midnight", [
    ["midnight", "Կեսգիշեր", "Մուգ ֆոն՝ վարդերով ու տաք երանգներով։"],
    ["dawn", "Լուսաբաց", "Բաց ֆոն՝ վարդագույն ու բորդո երանգներով։"],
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
