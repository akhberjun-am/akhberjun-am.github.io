import {
  coffeeSymbols, dailyNotes, months, poems, reflections, swatches, topics,
} from "./traditional-data.mjs";

const persianNumbers = new Intl.NumberFormat("ru", {useGrouping: false});
const persianDate = new Intl.DateTimeFormat("ru-u-ca-persian", {dateStyle: "long"});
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
  const panel = panelAt(root, "Загадай желание про себя и прочитай двустишие Хафиза с кратким толкованием.");
  let previous = -1;
  const draw = button("Открыть гадание по Хафизу", () => {
    previous = freshIndex(poems, previous);
    const {number, lines, reading} = poems[previous];
    const verse = element("p", lines.join("\n"), "verse-lines");
    verse.dir = "auto";
    if (/^\p{Script=Arabic}/u.test(lines[0])) verse.lang = "fa";
    const reference = element("p", `Хафиз, газель № ${persianNumbers.format(number)} на портале «Ганджур»`, "muted");
    showOutput(output, "Двустишие Хафиза", verse, reference, element("p", reading));
    remember(ctx, "hafez", `Хафиз · Газель ${persianNumbers.format(number)}`, lines.join("\n") + "\n" + reading);
    draw.textContent = "Другое двустишие";
  }, "button");
  panel.append(draw);
  const output = outputArea(panel);
}

function renderDaily(root, ctx) {
  const panel = panelAt(root, "Для каждой даты показывается одно и то же короткое послание.");
  let recordedDate;
  const draw = button("Послание на сегодня", () => {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const [title, reading] = dailyNotes[day % dailyNotes.length];
    const date = persianDate.format(now);
    showOutput(output, title, element("p", date, "badge"), element("p", reading));
    if (recordedDate !== day) {
      remember(ctx, "daily", `Сегодня · ${title}`, date + "\n" + reading);
      recordedDate = day;
    }
  });
  panel.append(draw);
  const output = outputArea(panel);
}

function renderCoffee(root, ctx) {
  const panel = panelAt(root, "Переверни виртуальную чашку, чтобы случайным образом открыть один из десяти готовых символов.");
  let previous = -1;
  const draw = button("Перевернуть чашку", () => {
    previous = freshIndex(coffeeSymbols, previous);
    const [symbol, name, reading] = coffeeSymbols[previous];
    const decoration = element("p", symbol, "symbol-result");
    decoration.setAttribute("aria-hidden", "true");
    showOutput(output, `Узор в чашке · ${name}`, decoration, element("p", reading));
    remember(ctx, "coffee", `Виртуальная чашка кофе · ${name}`, reading);
    draw.textContent = "Перевернуть чашку снова";
  });
  panel.append(draw);
  const output = outputArea(panel);
}

function renderMonths(page, root, ctx) {
  const annual = page === "year";
  const panel = panelAt(root, annual
    ? "Выбери месяц рождения. У каждого месяца есть постоянное упражнение, к которому можно возвращаться каждый год."
    : "Выбери месяц рождения по солнечному календарю хиджры и прочитай соответствующее символическое толкование.");
  const choices = element("div", null, "choice-grid");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "Месяц рождения");
  panel.append(choices);
  const output = outputArea(panel);
  const monthButtons = [];

  for (const [name, theme, monthNote, yearNote] of months) {
    const choose = button(name, () => {
      for (const other of monthButtons) other.setAttribute("aria-pressed", String(other === choose));
      const reading = annual ? yearNote : monthNote;
      const title = `Месяц рождения: ${name}`;
      showOutput(output, title, element("p", theme, "badge"), element("p", reading));
      remember(ctx, page, annual ? `Ежегодная практика · ${name}` : title, theme + "\n" + reading);
    }, "choice-button");
    choose.setAttribute("aria-pressed", "false");
    monthButtons.push(choose);
    choices.append(choose);
  }
}

function renderQuran(root, ctx) {
  const panel = panelAt(root, "Выбери тему и букву, чтобы прочитать один из аятов, подобранных по этой теме.");
  const phase = element("div");
  panel.append(phase);
  const output = outputArea(panel);

  function showTopics(focus = false) {
    output.replaceChildren();
    output.hidden = true;
    const title = element("h2", "Тема для размышления");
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
    const title = element("h2", "Выбери букву");
    title.tabIndex = -1;
    const choices = element("div", null, "choice-grid");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "Буквы на выбор");
    letters.forEach((letter, index) => {
      choices.append(button(letter, () => {
        const {verse, reference, meaning, reflection} = reflections[matches[index % matches.length]];
        const arabic = element("p", verse, "verse-lines");
        arabic.lang = "ar";
        arabic.dir = "rtl";
        phase.hidden = true;
        const toolbar = element("div", null, "toolbar");
        toolbar.append(button("Выбрать заново", () => showTopics(true)));
        showOutput(output, topic, arabic, element("p", reference, "badge"),
          element("p", meaning), element("p", reflection), toolbar);
        remember(ctx, "quran", `Размышление над Кораном · ${topic}`, verse + "\n" + reference + "\n" + meaning + "\n" + reflection);
      }, "choice-button"));
    });
    phase.replaceChildren(title, choices, button("Сменить тему", () => showTopics(true)));
    title.focus();
  }

  showTopics();
}

function renderColors(root, ctx) {
  const panel = panelAt(root, "Дважды расставь восемь цветов по предпочтению. В конце ты увидишь свой выбор и символическое значение первого цвета в каждом раунде.");
  const phase = element("div");
  panel.append(phase);
  const output = outputArea(panel);

  function startRound(roundIndex, firstOrder, focus = false) {
    const selections = [];
    const round = roundIndex === 1 ? "Первый этап" : "Второй этап";
    const title = element("h2", round);
    title.tabIndex = -1;
    const progress = element("p", "Выбрано 0 из 8 цветов", "muted");
    progress.setAttribute("role", "status");
    const choices = element("div", null, "choice-grid");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", round + " цвет");

    for (const color of swatches) {
      const choose = button(color.name, () => {
        selections.push(color);
        choose.disabled = true;
        choose.textContent = color.name + " · " + persianNumbers.format(selections.length);
        choose.prepend(swatch);
        progress.textContent = persianNumbers.format(selections.length) + " из 8 цветов выбрано";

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
    const firstOrder = `Первый этап — ${orderText(first)}`;
    const secondOrder = `Второй этап — ${orderText(second)}`;
    const mood = first[0] === second[0]
      ? `На обоих этапах первым выбором был цвет ${first[0].name}. Его символическая тема — «${first[0].theme}».`
      : `Первый выбор сменился с цвета ${first[0].name} (тема — ${first[0].theme}) на цвет ${second[0].name} (тема — ${second[0].theme}).`;
    const toolbar = element("div", null, "toolbar");
    toolbar.append(button("Сыграть ещё раз", () => {
      output.hidden = true;
      output.replaceChildren();
      startRound(1, null, true);
    }));
    showOutput(output, "Твой порядок цветов", element("p", firstOrder), element("p", secondOrder),
      element("p", mood), toolbar);
    remember(ctx, "colors", "Порядок цветов", [firstOrder, secondOrder, mood].join("\n"));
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
