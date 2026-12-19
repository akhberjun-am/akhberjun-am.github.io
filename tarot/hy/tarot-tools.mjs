import { cards, shuffledCards } from "./tarot-data.mjs";

const formats = {
  kabir: {
    title: "Մեծ արկաններ",
    limit: 4,
    roles: ["Մտադրության ներկա վիճակը", "Դժվարություն", "Հենարան", "Հաջորդ քայլը"],
    summary: "Մեծ արկանների չորս քարտով ընդհանուր հայացք նետիր մտադրությանդ։",
  },
  universal: {
    title: "Տիեզերքի Տարո",
    limit: 6,
    roles: ["Զգացմունք", "Ցանկություն", "Վախ", "Ինչն է օգնում", "Խոչընդոտը", "Հնարավոր ուղին"],
    summary: "Վեց քարտ՝ յուրաքանչյուրը մտադրությանդ մեկ կողմը տեսնելու համար։",
  },
  yesno: {
    title: "Այո կամ ոչ Տարո",
    limit: 1,
    roles: ["Խորհրդանշական պատասխան"],
    summary: "Մտքումդ մի կարճ հարց տուր և մի քարտ վերցրու խորհրդանշական պատասխան ստանալու համար։",
  },
  saghir: {
    title: "16 քարտով դասավորություն",
    limit: 16,
    summary: "Ամբողջ 78-քարտանոց տրցակից 16 քարտ՝ կյանքի չորս ոլորտների մասին խորհելու համար։",
    spreads: [
      { title: "Զգացմունք և կապ", roles: ["Ներկա զգացմունքը", "Կարիքը", "Չասվածը", "Մերձենալու առիթ"] },
      { title: "Որոշում և շարժում", roles: ["Ցանկություն", "Ուժի աղբյուրը", "Շարժման խոչընդոտը", "Գործնական քայլը"] },
      { title: "Միտք և երկխոսություն", roles: ["Գերիշխող միտքը", "Կարևոր հարցը", "Դադարի տեղը", "Անհրաժեշտ զրույցը"] },
      { title: "Միջոցներ և կայունություն", roles: ["Ներկա հիմքը", "Աջակցություն", "Պատասխանատվություն", "Ամփոփում"] },
    ],
  },
};

const fa = new Intl.NumberFormat("hy");
const answers = { yes: "Այո", maybe: "Գուցե", no: "Ոչ" };

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(text, className) {
  const node = element("button", text, className);
  node.type = "button";
  return node;
}

function resultCard(card, role) {
  const entry = element("article", "", "card-result");
  const symbol = element("span", card.symbol, "tarot-result-symbol");
  symbol.setAttribute("aria-hidden", "true");
  const title = element("h3", card.name);
  entry.append(symbol, element("p", role, "badge"), title, element("p", card.meaning));
  return entry;
}

export function renderTarot(page, root, ctx) {
  const format = formats[page];
  if (!format) return false;
  const pool = page === "saghir" ? cards : cards.filter(({ group }) => group === "major");
  const panel = element("section", "", "panel tarot-tool");
  const spread = element("div", "", "deck-grid");
  spread.setAttribute("role", "group");
  spread.setAttribute("aria-label", "Փակ քարտեր");
  const live = element("p", "", "muted");
  live.setAttribute("role", "status");
  const result = element("div", "", "result-box tarot-results");
  result.hidden = true;
  const resultTitle = element("h2", "Քարտերի մեկնաբանությունը");
  resultTitle.tabIndex = -1;
  const resultBody = element("div");
  result.append(resultTitle);
  if (page === "yesno") {
    result.append(element("p", "Յուրաքանչյուր քարտ նախապես ունի «այո», «գուցե» կամ «ոչ» պատասխան։ Կարևոր որոշումների համար հիմնվիր ստուգելի տեղեկությունների վրա։", "muted"));
  }
  result.append(resultBody, element("p", "Ընթերցումները ժամանցի և մտորումների համար են։", "muted"));
  const controls = element("div", "", "toolbar");
  const shuffle = button("Խառնել քարտերը", "button secondary");
  const retry = button("Կրկին ընտրել", "button");
  retry.hidden = true;
  controls.append(shuffle, retry);
  const summary = element("p", format.summary);
  panel.append(summary, live, controls, spread, result);

  let order = [];
  let picked = [];

  function draw() {
    order = shuffledCards(pool);
    picked = [];
    live.textContent = fa.format(format.limit) + " քարտ ընտրիր։";
    result.hidden = true;
    spread.hidden = false;
    shuffle.hidden = false;
    retry.hidden = true;
    spread.replaceChildren(...order.map((_, index) => drawButton(index)));
  }

  function showReading() {
    const answer = page === "yesno" ? answers[picked[0].answer] : "";
    const entries = [];
    resultTitle.textContent = answer ? `Խորհրդանշական պատասխանը՝ ${answer}` : "Քարտերի մեկնաբանությունը";
    resultBody.replaceChildren();
    if (format.spreads) {
      format.spreads.forEach((part, groupIndex) => {
        const group = element("section", "", "tarot-result-group");
        const grid = element("div", "", "choice-grid");
        part.roles.forEach((role, index) => {
          const card = picked[groupIndex * part.roles.length + index];
          grid.append(resultCard(card, role));
          entries.push(part.title + "، " + role + " · " + card.name + " — " + card.meaning);
        });
        group.append(element("h3", part.title), grid);
        resultBody.append(group);
      });
    } else {
      const grid = element("div", "", "choice-grid");
      picked.forEach((card, index) => {
        const role = format.roles[index];
        grid.append(resultCard(card, role));
        entries.push(role + " · " + card.name + " — " + card.meaning);
      });
      resultBody.append(grid);
      if (answer) entries.unshift(`Խորհրդանշական պատասխանը՝ ${answer}`);
    }

    spread.hidden = true;
    shuffle.hidden = true;
    result.hidden = false;
    retry.hidden = false;
    live.textContent = "Քարտերի մեկնաբանությունը պատրաստ է։";
    resultTitle.focus();
    ctx.record({ title: format.title, text: entries.join("\n"), source: page });
  }

  function drawButton(index) {
    const faceDownName = `Փակ քարտ ${fa.format(index + 1)}`;
    const cardButton = button("✦", "deck-button");
    cardButton.setAttribute("aria-label", faceDownName);
    cardButton.addEventListener("click", () => {
      if (cardButton.getAttribute("aria-disabled") === "true") return;
      const card = order[index];
      picked.push(card);
      cardButton.textContent = card.symbol;
      cardButton.setAttribute("aria-label", `Ընտրվել է՝ ${card.name}`);
      cardButton.setAttribute("aria-disabled", "true");
      cardButton.classList.add("is-selected");
      if (picked.length === format.limit) {
        showReading();
        return;
      }
      live.textContent = fa.format(picked.length) + " / " + fa.format(format.limit) + " քարտ ընտրված է։";
    });
    return cardButton;
  }

  function shuffleSpread() {
    draw();
    live.textContent = `Քարտերը խառնվեցին։ ${live.textContent}`;
    document.dispatchEvent(new CustomEvent("reading:shuffle", { detail: { target: spread } }));

    if (document.documentElement.dataset.motion === "off" ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const center = spread.getBoundingClientRect().left + spread.clientWidth / 2;
    const visibleCards = [...spread.children].filter((cardButton) => {
      const bounds = cardButton.getBoundingClientRect();
      return bounds.bottom > 0 && bounds.top < window.innerHeight;
    }).slice(0, 18);

    visibleCards.forEach((cardButton, index) => {
      if (typeof cardButton.animate !== "function") return;
      const bounds = cardButton.getBoundingClientRect();
      const pull = (center - bounds.left - bounds.width / 2) * .37;
      cardButton.animate([
        { transform: "translate(0, 0) rotate(0)", offset: 0 },
        { transform: `translate(${pull}px, ${index % 2 ? 6 : -8}px) rotate(${index % 2 ? -13 : 13}deg)`, offset: .42 },
        { transform: "translate(0, 0) rotate(0)", offset: 1 },
      ], { duration: 440, delay: (index % 5) * 24, easing: "cubic-bezier(.28, .7, .29, 1)" });
    });
  }

  shuffle.addEventListener("click", shuffleSpread);
  retry.addEventListener("click", () => {
    draw();
    spread.firstElementChild.focus();
  });

  draw();
  root.append(panel);
  return true;
}
