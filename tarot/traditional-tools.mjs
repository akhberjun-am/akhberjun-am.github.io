import {
  coffeeSymbols, dailyNotes, months, poems, reflections, swatches, topics,
} from "./traditional-data.mjs";

const persianNumbers = new Intl.NumberFormat("fa-IR", {useGrouping: false});
const persianDate = new Intl.DateTimeFormat("fa-IR-u-ca-persian", {dateStyle: "long"});
const letters = [..."ابتثجحخدذرزسشصضطظعغفقکلمنوهی"];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function button(label, handler, className = "button") {
  const node = element("button", label, className);
  node.type = "button";
  node.addEventListener("click", handler);
  return node;
}

function panelAt(root, explanation) {
  const panel = element("section", null, "panel");
  if (explanation) panel.append(element("p", explanation, "muted"));
  root.append(panel);
  return panel;
}

function outputArea(panel) {
  const output = element("div", null, "result-box");
  output.hidden = true;
  panel.append(output);
  return output;
}

function showOutput(output, title, ...content) {
  const heading = element("h2", title);
  heading.tabIndex = -1;
  output.replaceChildren(heading, ...content);
  output.hidden = false;
  heading.focus();
}

function remember(ctx, source, title, text) {
  ctx?.record?.({title, text, source});
}

function freshIndex(entries, previous = -1) {
  const slots = entries.length - Number(previous >= 0);
  const index = Math.floor(Math.random() * slots);
  return previous >= 0 && index >= previous ? index + 1 : index;
}

function renderHafez(root, ctx) {
  const panel = panelAt(root, "نیتت رو در دل نگه دار و بیتی از دیوان حافظ همراه با برداشتی کوتاه بخون.");
  let previous = -1;
  const draw = button("گرفتن فال حافظ", () => {
    previous = freshIndex(poems, previous);
    const {number, lines, reading} = poems[previous];
    const verse = element("p", lines.join("\n"), "verse-lines");
    const reference = element("p", "حافظ، غزل شمارهٔ " + persianNumbers.format(number) + " در گنجور", "muted");
    showOutput(output, "بیتی از غزل حافظ", verse, reference, element("p", reading));
    remember(ctx, "hafez", "فال حافظ · غزل " + persianNumbers.format(number), lines.join("\n") + "\n" + reading);
    draw.textContent = "یک بیت دیگر";
  }, "button");
  panel.append(draw);
  const output = outputArea(panel);
}

function renderDaily(root, ctx) {
  const panel = panelAt(root, "برای هر تاریخ، یک پیام کوتاه ثابت نمایش داده می‌شود.");
  let recordedDate;
  const draw = button("دیدن پیام امروز", () => {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const [title, reading] = dailyNotes[day % dailyNotes.length];
    const date = persianDate.format(now);
    showOutput(output, title, element("p", date, "badge"), element("p", reading));
    if (recordedDate !== day) {
      remember(ctx, "daily", "پیام امروز · " + title, date + "\n" + reading);
      recordedDate = day;
    }
  });
  panel.append(draw);
  const output = outputArea(panel);
}

function renderCoffee(root, ctx) {
  const panel = panelAt(root, "با برگرداندن فنجان مجازی، یکی از ده نماد آماده به‌تصادف انتخاب می‌شود.");
  let previous = -1;
  const draw = button("برگرداندن فنجان", () => {
    previous = freshIndex(coffeeSymbols, previous);
    const [symbol, name, reading] = coffeeSymbols[previous];
    const decoration = element("p", symbol, "symbol-result");
    decoration.setAttribute("aria-hidden", "true");
    showOutput(output, "نقش فنجان · " + name, decoration, element("p", reading));
    remember(ctx, "coffee", "فنجان مجازی · " + name, reading);
    draw.textContent = "برگرداندن دوبارهٔ فنجان";
  });
  panel.append(draw);
  const output = outputArea(panel);
}

function renderMonths(page, root, ctx) {
  const annual = page === "year";
  const panel = panelAt(root, annual
    ? "ماه تولدت را انتخاب کن. برای هر ماه یک تمرین ثابت وجود دارد که می‌توانی هر سال انجام دهی."
    : "ماه تولدت را در تقویم شمسی انتخاب کن تا متن نمادینِ همان ماه را بخوانی.");
  const choices = element("div", null, "choice-grid");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "ماه تولد");
  panel.append(choices);
  const output = outputArea(panel);
  const monthButtons = [];

  for (const [name, theme, monthNote, yearNote] of months) {
    const choose = button(name, () => {
      for (const other of monthButtons) other.setAttribute("aria-pressed", String(other === choose));
      const reading = annual ? yearNote : monthNote;
      const title = "متولدین " + name;
      showOutput(output, title, element("p", theme, "badge"), element("p", reading));
      remember(ctx, page, annual ? "تمرین سالانه · " + name : title, theme + "\n" + reading);
    }, "choice-button");
    choose.setAttribute("aria-pressed", "false");
    monthButtons.push(choose);
    choices.append(choose);
  }
}

function renderQuran(root, ctx) {
  const panel = panelAt(root, "یک موضوع و یک حرف انتخاب کن تا آیه‌ای از میان آیه‌های برگزیدهٔ همان موضوع بخوانی.");
  const phase = element("div");
  panel.append(phase);
  const output = outputArea(panel);

  function showTopics(focus = false) {
    output.replaceChildren();
    output.hidden = true;
    const title = element("h2", "موضوع تأمل");
    title.tabIndex = -1;
    const choices = element("div", null, "choice-grid");
    for (const [topic, matches] of topics) {
      choices.append(button(topic, () => showLetters(topic, matches), "choice-button"));
    }
    phase.replaceChildren(title, choices);
    phase.hidden = false;
    if (focus) title.focus();
  }

  function showLetters(topic, matches) {
    const title = element("h2", "یک حرف انتخاب کن");
    title.tabIndex = -1;
    const choices = element("div", null, "choice-grid");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "حروف انتخابی");
    letters.forEach((letter, index) => {
      choices.append(button(letter, () => {
        const {verse, reference, meaning, reflection} = reflections[matches[index % matches.length]];
        const arabic = element("p", verse, "verse-lines");
        arabic.lang = "ar";
        arabic.dir = "rtl";
        phase.hidden = true;
        const toolbar = element("div", null, "toolbar");
        toolbar.append(button("انتخاب دوباره", () => showTopics(true)));
        showOutput(output, topic, arabic, element("p", reference, "badge"),
          element("p", meaning), element("p", reflection), toolbar);
        remember(ctx, "quran", "تأمل قرآنی · " + topic, verse + "\n" + reference + "\n" + meaning + "\n" + reflection);
      }, "choice-button"));
    });
    phase.replaceChildren(title, choices, button("تغییر موضوع", () => showTopics(true)));
    title.focus();
  }

  showTopics();
}

function renderColors(root, ctx) {
  const panel = panelAt(root, "هشت رنگ را دو بار به ترتیب علاقه‌ات انتخاب کن. در پایان، انتخاب‌ها و معنی نمادین رنگ اول هر دور را می‌بینی.");
  const phase = element("div");
  panel.append(phase);
  const output = outputArea(panel);

  function startRound(roundIndex, firstOrder, focus = false) {
    const selections = [];
    const round = roundIndex === 1 ? "دور اول" : "دور دوم";
    const title = element("h2", round);
    title.tabIndex = -1;
    const progress = element("p", "۰ از ۸ رنگ انتخاب شده", "muted");
    progress.setAttribute("role", "status");
    const choices = element("div", null, "choice-grid");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", round + " انتخاب رنگ");

    for (const color of swatches) {
      const choose = button(color.name, () => {
        selections.push(color);
        choose.disabled = true;
        choose.textContent = color.name + " · " + persianNumbers.format(selections.length);
        choose.prepend(swatch);
        progress.textContent = persianNumbers.format(selections.length) + " از ۸ رنگ انتخاب شده";

        if (selections.length === swatches.length) {
          if (roundIndex === 1) startRound(2, selections, true);
          else showColorResult(firstOrder, selections);
        } else {
          choices.querySelector("button:not(:disabled)")?.focus();
        }
      }, "choice-button");
      const swatch = element("span", null, "color-swatch");
      swatch.style.setProperty("--swatch", color.color);
      swatch.setAttribute("aria-hidden", "true");
      choose.prepend(swatch);
      choices.append(choose);
    }

    phase.replaceChildren(title, progress, choices);
    phase.hidden = false;
    if (focus) title.focus();
  }

  function showColorResult(first, second) {
    phase.hidden = true;
    const orderText = (order) => order.map((color) => color.name).join("، ");
    const firstOrder = "دور اول — " + orderText(first);
    const secondOrder = "دور دوم — " + orderText(second);
    const mood = first[0] === second[0]
      ? "در هر دو دور " + first[0].name + " انتخاب اولت بود. مضمون نمادین آن " + first[0].theme + " است."
      : "انتخاب اول از " + first[0].name + " با مضمون " + first[0].theme + " به " + second[0].name + " با مضمون " + second[0].theme + " رسید.";
    const toolbar = element("div", null, "toolbar");
    toolbar.append(button("بازی دوباره", () => {
      output.hidden = true;
      output.replaceChildren();
      startRound(1, null, true);
    }));
    showOutput(output, "ترتیب رنگ‌های تو", element("p", firstOrder), element("p", secondOrder),
      element("p", mood), toolbar);
    remember(ctx, "colors", "ترتیب رنگ‌ها", [firstOrder, secondOrder, mood].join("\n"));
  }

  startRound(1, null);
}

export function renderTraditional(page, root, ctx) {
  switch (page) {
    case "hafez": return renderHafez(root, ctx);
    case "daily": return renderDaily(root, ctx);
    case "coffee": return renderCoffee(root, ctx);
    case "astrology":
    case "year": return renderMonths(page, root, ctx);
    case "quran": return renderQuran(root, ctx);
    case "colors": return renderColors(root, ctx);
    default: return undefined;
  }
}
