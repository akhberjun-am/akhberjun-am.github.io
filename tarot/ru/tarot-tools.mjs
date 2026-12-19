import { cards, shuffledCards } from "./tarot-data.mjs";

const formats = {
  kabir: {
    title: "Старшие арканы",
    limit: 4,
    roles: ["Что стоит за намерением", "Трудность", "Опора", "Следующий шаг"],
    summary: "Четыре старших аркана, чтобы увидеть намерение целиком.",
  },
  universal: {
    title: "Таро Вселенной",
    limit: 6,
    roles: ["Чувство", "Желание", "Страх", "Что поможет", "Что мешает", "Возможный путь"],
    summary: "Каждая из шести карт освещает одну сторону намерения.",
  },
  yesno: {
    title: "Таро «Да или нет»",
    limit: 1,
    roles: ["Символический ответ"],
    summary: "Мысленно задай короткий вопрос и выбери одну карту для символического ответа.",
  },
  saghir: {
    title: "Расклад на 16 карт",
    limit: 16,
    summary: "Шестнадцать карт из полной колоды помогут взглянуть на четыре сферы жизни.",
    spreads: [
      { title: "Чувства и связь", roles: ["Текущее чувство", "Потребность", "Что осталось невысказанным", "Возможность сблизиться"] },
      { title: "Решение и действие", roles: ["Желание", "Источник сил", "Что мешает действовать", "Практический шаг"] },
      { title: "Мысли и разговор", roles: ["Главная мысль", "Важный вопрос", "Где стоит сделать паузу", "Нужный разговор"] },
      { title: "Ресурсы и устойчивость", roles: ["Текущая основа", "Опора", "Ответственность", "Итог"] },
    ],
  },
};

const fa = new Intl.NumberFormat("ru");
const answers = { yes: "Да", maybe: "Возможно", no: "Нет" };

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
  spread.setAttribute("aria-label", "Карты рубашкой вверх");
  const live = element("p", "", "muted");
  live.setAttribute("role", "status");
  const result = element("div", "", "result-box tarot-results");
  result.hidden = true;
  const resultTitle = element("h2", "Толкование карт");
  resultTitle.tabIndex = -1;
  const resultBody = element("div");
  result.append(resultTitle);
  if (page === "yesno") {
    result.append(element("p", "За каждой картой заранее закреплён ответ «да», «возможно» или «нет». Принимая важные решения, опирайся на сведения, которые можно проверить.", "muted"));
  }
  result.append(resultBody, element("p", "Расклады предназначены для развлечения и размышления.", "muted"));
  const controls = element("div", "", "toolbar");
  const shuffle = button("Перемешать карты", "button secondary");
  const retry = button("Новый расклад", "button");
  retry.hidden = true;
  controls.append(shuffle, retry);
  const summary = element("p", format.summary);
  panel.append(summary, live, controls, spread, result);

  let order = [];
  let picked = [];

  function draw() {
    order = shuffledCards(pool);
    picked = [];
    live.textContent = fa.format(format.limit) + " карт нужно выбрать.";
    result.hidden = true;
    spread.hidden = false;
    shuffle.hidden = false;
    retry.hidden = true;
    spread.replaceChildren(...order.map((_, index) => drawButton(index)));
  }

  function showReading() {
    const answer = page === "yesno" ? answers[picked[0].answer] : "";
    const entries = [];
    resultTitle.textContent = answer ? `Символический ответ: ${answer}` : "Толкование карт";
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
      if (answer) entries.unshift(`Символический ответ: ${answer}`);
    }

    spread.hidden = true;
    shuffle.hidden = true;
    result.hidden = false;
    retry.hidden = false;
    live.textContent = "Толкование карт готово.";
    resultTitle.focus();
    ctx.record({ title: format.title, text: entries.join("\n"), source: page });
  }

  function drawButton(index) {
    const faceDownName = `Закрытая карта ${fa.format(index + 1)}`;
    const cardButton = button("✦", "deck-button");
    cardButton.setAttribute("aria-label", faceDownName);
    cardButton.addEventListener("click", () => {
      if (cardButton.getAttribute("aria-disabled") === "true") return;
      const card = order[index];
      picked.push(card);
      cardButton.textContent = card.symbol;
      cardButton.setAttribute("aria-label", `Выбрана карта: ${card.name}`);
      cardButton.setAttribute("aria-disabled", "true");
      cardButton.classList.add("is-selected");
      if (picked.length === format.limit) {
        showReading();
        return;
      }
      live.textContent = fa.format(picked.length) + " из " + fa.format(format.limit) + " карт выбрано.";
    });
    return cardButton;
  }

  function shuffleSpread() {
    draw();
    live.textContent = `Карты перемешаны. ${live.textContent}`;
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
