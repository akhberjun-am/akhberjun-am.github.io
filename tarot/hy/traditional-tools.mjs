import {
  coffeeSymbols, dailyNotes, months, poems, reflections, swatches, topics,
} from "./traditional-data.mjs";

const persianNumbers = new Intl.NumberFormat("hy", {useGrouping: false});
const persianDate = new Intl.DateTimeFormat("hy-u-ca-persian", {dateStyle: "long"});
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
  const panel = panelAt(root, "Մտքումդ պահիր մտադրությունդ ու կարդա Հաֆեզի «Դիվանից» մի երկտող՝ կարճ մեկնաբանությամբ։");
  let previous = -1;
  const draw = button("Բացել Հաֆեզի գուշակությունը", () => {
    previous = freshIndex(poems, previous);
    const {number, lines, reading} = poems[previous];
    const verse = element("p", lines.join("\n"), "verse-lines");
    verse.dir = "auto";
    if (/^\p{Script=Arabic}/u.test(lines[0])) verse.lang = "fa";
    const reference = element("p", `Հաֆեզ, ղազալ № ${persianNumbers.format(number)}՝ Գանջուրում`, "muted");
    showOutput(output, "Երկտող Հաֆեզի ղազալից", verse, reference, element("p", reading));
    remember(ctx, "hafez", `Հաֆեզի գուշակություն · ղազալ ${persianNumbers.format(number)}`, lines.join("\n") + "\n" + reading);
    draw.textContent = "Մեկ այլ երկտող";
  }, "button");
  panel.append(draw);
  const output = outputArea(panel);
}

function renderDaily(root, ctx) {
  const panel = panelAt(root, "Ամեն ամսաթվի համար ցուցադրվում է մի հաստատուն կարճ ուղերձ։");
  let recordedDate;
  const draw = button("Կարդալ այսօրվա ուղերձը", () => {
    const now = new Date();
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
    const [title, reading] = dailyNotes[day % dailyNotes.length];
    const date = persianDate.format(now);
    showOutput(output, title, element("p", date, "badge"), element("p", reading));
    if (recordedDate !== day) {
      remember(ctx, "daily", `Այսօրվա ուղերձը · ${title}`, date + "\n" + reading);
      recordedDate = day;
    }
  });
  panel.append(draw);
  const output = outputArea(panel);
}

function renderCoffee(root, ctx) {
  const panel = panelAt(root, "Շրջիր վիրտուալ բաժակը՝ տասը պատրաստի խորհրդանիշներից մեկը պատահականորեն բացելու համար։");
  let previous = -1;
  const draw = button("Շրջել գավաթը", () => {
    previous = freshIndex(coffeeSymbols, previous);
    const [symbol, name, reading] = coffeeSymbols[previous];
    const decoration = element("p", symbol, "symbol-result");
    decoration.setAttribute("aria-hidden", "true");
    showOutput(output, `Գավաթի պատկերը · ${name}`, decoration, element("p", reading));
    remember(ctx, "coffee", `Սուրճի վիրտուալ բաժակ · ${name}`, reading);
    draw.textContent = "Կրկին շրջել գավաթը";
  });
  panel.append(draw);
  const output = outputArea(panel);
}

function renderMonths(page, root, ctx) {
  const annual = page === "year";
  const panel = panelAt(root, annual
    ? "Ընտրիր ծննդյան ամիսդ։ Յուրաքանչյուր ամիս ունի վարժություն, որին կարող ես վերադառնալ ամեն տարի։"
    : "Ընտրիր ծննդյան ամիսդ պարսկական արևային օրացույցով՝ այդ ամսվա խորհրդանշական մեկնաբանությունը կարդալու համար։");
  const choices = element("div", null, "choice-grid");
  choices.setAttribute("role", "group");
  choices.setAttribute("aria-label", "Ծննդյան ամիսը");
  panel.append(choices);
  const output = outputArea(panel);
  const monthButtons = [];

  for (const [name, theme, monthNote, yearNote] of months) {
    const choose = button(name, () => {
      for (const other of monthButtons) other.setAttribute("aria-pressed", String(other === choose));
      const reading = annual ? yearNote : monthNote;
      const title = `${name} ամսին ծնվածների համար`;
      showOutput(output, title, element("p", theme, "badge"), element("p", reading));
      remember(ctx, page, annual ? `Տարեկան վարժություն · ${name}` : title, theme + "\n" + reading);
    }, "choice-button");
    choose.setAttribute("aria-pressed", "false");
    monthButtons.push(choose);
    choices.append(choose);
  }
}

function renderQuran(root, ctx) {
  const panel = panelAt(root, "Ընտրիր թեմա և տառ՝ այդ թեմայի համար ընտրված այաներից մեկը կարդալու համար։");
  const phase = element("div");
  panel.append(phase);
  const output = outputArea(panel);

  function showTopics(focus = false) {
    output.replaceChildren();
    output.hidden = true;
    const title = element("h2", "Խորհելու թեմա");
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
    const title = element("h2", "Ընտրիր մի տառ");
    title.tabIndex = -1;
    const choices = element("div", null, "choice-grid");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", "Ընտրության տառերը");
    letters.forEach((letter, index) => {
      choices.append(button(letter, () => {
        const {verse, reference, meaning, reflection} = reflections[matches[index % matches.length]];
        const arabic = element("p", verse, "verse-lines");
        arabic.lang = "ar";
        arabic.dir = "rtl";
        phase.hidden = true;
        const toolbar = element("div", null, "toolbar");
        toolbar.append(button("Ընտրել կրկին", () => showTopics(true)));
        showOutput(output, topic, arabic, element("p", reference, "badge"),
          element("p", meaning), element("p", reflection), toolbar);
        remember(ctx, "quran", `Խորհրդածություն Ղուրանի շուրջ · ${topic}`, verse + "\n" + reference + "\n" + meaning + "\n" + reflection);
      }, "choice-button"));
    });
    phase.replaceChildren(title, choices, button("Փոխել թեման", () => showTopics(true)));
    title.focus();
  }

  showTopics();
}

function renderColors(root, ctx) {
  const panel = panelAt(root, "Երկու անգամ դասավորիր ութ գույներն ըստ նախասիրությանդ։ Վերջում կտեսնես ընտրություններդ և յուրաքանչյուր փուլի առաջին գույնի խորհրդանշական իմաստը։");
  const phase = element("div");
  panel.append(phase);
  const output = outputArea(panel);

  function startRound(roundIndex, firstOrder, focus = false) {
    const selections = [];
    const round = roundIndex === 1 ? "Առաջին փուլ" : "Երկրորդ փուլ";
    const title = element("h2", round);
    title.tabIndex = -1;
    const progress = element("p", "Ընտրված է 0 / 8 գույն", "muted");
    progress.setAttribute("role", "status");
    const choices = element("div", null, "choice-grid");
    choices.setAttribute("role", "group");
    choices.setAttribute("aria-label", round + " · գույների ընտրություն");

    for (const color of swatches) {
      const choose = button(color.name, () => {
        selections.push(color);
        choose.disabled = true;
        choose.textContent = color.name + " · " + persianNumbers.format(selections.length);
        choose.prepend(swatch);
        progress.textContent = persianNumbers.format(selections.length) + " / 8 գույն ընտրված է";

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
    const firstOrder = `Առաջին փուլ — ${orderText(first)}`;
    const secondOrder = `Երկրորդ փուլ — ${orderText(second)}`;
    const mood = first[0] === second[0]
      ? `Երկու փուլում էլ առաջինդ ${first[0].name} գույնն էր։ Դրա խորհրդանշական թեման է՝ ${first[0].theme}։`
      : `Առաջին ընտրությունդ ${first[0].name} գույնից, որի թեման ${first[0].theme} էր, փոխվեց ${second[0].name} գույնի՝ ${second[0].theme} թեմայով։`;
    const toolbar = element("div", null, "toolbar");
    toolbar.append(button("Կրկին խաղալ", () => {
      output.hidden = true;
      output.replaceChildren();
      startRound(1, null, true);
    }));
    showOutput(output, "Քո ընտրած գույների հերթականությունը", element("p", firstOrder), element("p", secondOrder),
      element("p", mood), toolbar);
    remember(ctx, "colors", "Գույների հերթականությունը", [firstOrder, secondOrder, mood].join("\n"));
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
