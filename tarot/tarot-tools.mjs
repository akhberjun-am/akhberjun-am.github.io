import { cards, shuffledCards } from "./tarot-data.mjs";

const formats = {
  kabir: {
    title: "تاروت کبیر",
    limit: 4,
    roles: ["حالِ نیت", "چالش", "پشتوانه", "قدم بعدی"],
    summary: "چیدمان چهارکارتی از آرکانای کبیر، با یک نگاه کلی به نیتت.",
  },
  universal: {
    title: "تاروت کائنات",
    limit: 6,
    roles: ["احساس", "خواسته", "ترس", "آنچه کمک می‌کند", "آنچه مانع می‌شود", "مسیر احتمالی"],
    summary: "شش کارت، هرکدام برای دیدن یک جنبه از نیتت.",
  },
  yesno: {
    title: "تاروت بله یا خیر",
    limit: 1,
    roles: ["پاسخ نمادین"],
    summary: "یک سؤال کوتاه در دل بپرس و یک کارت برای پاسخ نمادین بردار.",
  },
  saghir: {
    title: "چیدمان شانزده‌کارتی",
    limit: 16,
    summary: "چیدمان شانزده‌کارتی از دستهٔ کامل ۷۸ کارت برای تأمل در چهار بخش زندگی.",
    spreads: [
      { title: "احساس و پیوند", roles: ["احساس فعلی", "نیاز", "آنچه ناگفته مانده", "فرصت نزدیکی"] },
      { title: "تصمیم و حرکت", roles: ["خواسته", "منبع نیرو", "مانع حرکت", "قدم عملی"] },
      { title: "ذهن و گفت‌وگو", roles: ["فکر غالب", "پرسش مهم", "جایی برای مکث", "گفت‌وگوی لازم"] },
      { title: "منابع و ثبات", roles: ["پایهٔ فعلی", "پشتیبان", "مسئولیت", "جمع‌بندی"] },
    ],
  },
};

const fa = new Intl.NumberFormat("fa-IR");
const answers = { yes: "بله", maybe: "شاید", no: "خیر" };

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
  spread.setAttribute("aria-label", "کارت‌های پشت‌ورو");
  const live = element("p", "", "muted");
  live.setAttribute("role", "status");
  const result = element("div", "", "result-box tarot-results");
  result.hidden = true;
  const resultTitle = element("h2", "تعبیر کارت‌ها");
  resultTitle.tabIndex = -1;
  const resultBody = element("div");
  result.append(resultTitle);
  if (page === "yesno") {
    result.append(element("p", "بله، شاید و خیر از قبل به کارت‌ها نسبت داده شده‌اند. برای تصمیم‌های مهم، به اطلاعات قابل‌بررسی تکیه کن.", "muted"));
  }
  result.append(resultBody, element("p", "خوانش‌ها برای سرگرمی و تأمل‌اند.", "muted"));
  const controls = element("div", "", "toolbar");
  const shuffle = button("بُر زدن کارت‌ها", "button secondary");
  const retry = button("فال دوباره", "button");
  retry.hidden = true;
  controls.append(shuffle, retry);
  const summary = element("p", format.summary);
  panel.append(summary, live, controls, spread, result);

  let order = [];
  let picked = [];

  function draw() {
    order = shuffledCards(pool);
    picked = [];
    live.textContent = fa.format(format.limit) + " کارت انتخاب کن.";
    result.hidden = true;
    spread.hidden = false;
    shuffle.hidden = false;
    retry.hidden = true;
    spread.replaceChildren(...order.map((_, index) => drawButton(index)));
  }

  function showReading() {
    const answer = page === "yesno" ? answers[picked[0].answer] : "";
    const entries = [];
    resultTitle.textContent = answer ? "پاسخ نمادین: " + answer : "تعبیر کارت‌ها";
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
      if (answer) entries.unshift("پاسخ نمادین: " + answer);
    }

    spread.hidden = true;
    shuffle.hidden = true;
    result.hidden = false;
    retry.hidden = false;
    live.textContent = "تعبیر کارت‌ها آماده است.";
    resultTitle.focus();
    ctx.record({ title: format.title, text: entries.join("\n"), source: page });
  }

  function drawButton(index) {
    const faceDownName = "کارت پشت‌ورو " + fa.format(index + 1);
    const cardButton = button("✦", "deck-button");
    cardButton.setAttribute("aria-label", faceDownName);
    cardButton.addEventListener("click", () => {
      if (cardButton.getAttribute("aria-disabled") === "true") return;
      const card = order[index];
      picked.push(card);
      cardButton.textContent = card.symbol;
      cardButton.setAttribute("aria-label", "انتخاب شد: " + card.name);
      cardButton.setAttribute("aria-disabled", "true");
      cardButton.classList.add("is-selected");
      if (picked.length === format.limit) {
        showReading();
        return;
      }
      live.textContent = fa.format(picked.length) + " از " + fa.format(format.limit) + " کارت انتخاب شد.";
    });
    return cardButton;
  }

  function shuffleSpread() {
    draw();
    live.textContent = "کارت‌ها بُر خوردند. " + live.textContent;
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
