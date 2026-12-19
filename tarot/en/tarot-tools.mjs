import { cards, shuffledCards } from "./tarot-data.mjs";

const formats = {
  kabir: {
    title: "Major Arcana",
    limit: 4,
    roles: ["Where your intention stands", "Challenge", "Support", "Next step"],
    summary: "Four Major Arcana cards for an overview of your intention.",
  },
  universal: {
    title: "Universe Spread",
    limit: 6,
    roles: ["Feeling", "Desire", "Fear", "What helps", "What gets in the way", "A possible direction"],
    summary: "Six cards, each showing a different aspect of your intention.",
  },
  yesno: {
    title: "Yes or No Tarot",
    limit: 1,
    roles: ["Symbolic answer"],
    summary: "Think of a short question and draw one card for a symbolic answer.",
  },
  saghir: {
    title: "16-Card Spread",
    limit: 16,
    summary: "Sixteen cards from the full deck to reflect on four areas of your life.",
    spreads: [
      { title: "Feelings and connection", roles: ["Current feeling", "Need", "What's left unsaid", "A chance to connect"] },
      { title: "Decisions and movement", roles: ["Desire", "Source of strength", "What holds you back", "Practical step"] },
      { title: "Thinking and conversation", roles: ["What's on your mind", "Key question", "Time to pause", "Conversation to have"] },
      { title: "Resources and stability", roles: ["Current foundation", "Support", "Responsibility", "To sum up"] },
    ],
  },
};

const fa = new Intl.NumberFormat("en");
const answers = { yes: "Yes", maybe: "Maybe", no: "No" };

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
  spread.setAttribute("aria-label", "Face-down cards");
  const live = element("p", "", "muted");
  live.setAttribute("role", "status");
  const result = element("div", "", "result-box tarot-results");
  result.hidden = true;
  const resultTitle = element("h2", "Card interpretations");
  resultTitle.tabIndex = -1;
  const resultBody = element("div");
  result.append(resultTitle);
  if (page === "yesno") {
    result.append(element("p", "Each card has a preset yes, maybe, or no. For important decisions, rely on information you can verify.", "muted"));
  }
  result.append(resultBody, element("p", "Readings are for reflection and entertainment.", "muted"));
  const controls = element("div", "", "toolbar");
  const shuffle = button("Shuffle cards", "button secondary");
  const retry = button("Draw again", "button");
  retry.hidden = true;
  controls.append(shuffle, retry);
  const summary = element("p", format.summary);
  panel.append(summary, live, controls, spread, result);

  let order = [];
  let picked = [];

  function draw() {
    order = shuffledCards(pool);
    picked = [];
    live.textContent = fa.format(format.limit) + " to pick.";
    result.hidden = true;
    spread.hidden = false;
    shuffle.hidden = false;
    retry.hidden = true;
    spread.replaceChildren(...order.map((_, index) => drawButton(index)));
  }

  function showReading() {
    const answer = page === "yesno" ? answers[picked[0].answer] : "";
    const entries = [];
    resultTitle.textContent = answer ? `Symbolic answer: ${answer}` : "Card interpretations";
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
      if (answer) entries.unshift(`Symbolic answer: ${answer}`);
    }

    spread.hidden = true;
    shuffle.hidden = true;
    result.hidden = false;
    retry.hidden = false;
    live.textContent = "Your reading is ready.";
    resultTitle.focus();
    ctx.record({ title: format.title, text: entries.join("\n"), source: page });
  }

  function drawButton(index) {
    const faceDownName = `Face-down card ${fa.format(index + 1)}`;
    const cardButton = button("✦", "deck-button");
    cardButton.setAttribute("aria-label", faceDownName);
    cardButton.addEventListener("click", () => {
      if (cardButton.getAttribute("aria-disabled") === "true") return;
      const card = order[index];
      picked.push(card);
      cardButton.textContent = card.symbol;
      cardButton.setAttribute("aria-label", `Selected: ${card.name}`);
      cardButton.setAttribute("aria-disabled", "true");
      cardButton.classList.add("is-selected");
      if (picked.length === format.limit) {
        showReading();
        return;
      }
      live.textContent = fa.format(picked.length) + " of " + fa.format(format.limit) + " picked.";
    });
    return cardButton;
  }

  function shuffleSpread() {
    draw();
    live.textContent = `Cards shuffled. ${live.textContent}`;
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
