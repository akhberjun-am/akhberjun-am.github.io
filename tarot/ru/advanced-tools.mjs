import { cards } from "./tarot-data.mjs";

const readings = [
  {
    id: "love",
    title: "Таро любви",
    detail: "Пять карт о чувствах, разговоре и пути отношений",
    positions: [
      ["Твоё состояние", "Заметь, какая потребность сейчас важнее всего."],
      ["Взгляд на партнёра", "Вспомни то, что видел или слышал от этого человека лично."],
      ["Отложенный разговор", "Найди ясный вопрос для следующей беседы."],
      ["Что сближает", "Подумай о небольшом конкретном поступке."],
      ["Дальнейший путь", "Какой шаг будет учитывать чувства обоих?"],
    ],
  },
  {
    id: "general",
    title: "Таро-подсказка",
    detail: "Три карты о ситуации, препятствии и следующем шаге",
    positions: [
      ["Текущая ситуация", "Назови одну вещь, которая уже ясна."],
      ["Препятствие", "Определи, что в этой ситуации зависит от тебя."],
      ["Следующий шаг", "Выбери одно небольшое действие на сегодня."],
    ],
  },
  {
    id: "timeline",
    title: "Таро времени",
    detail: "Три карты о прошлом, настоящем и будущем направлении",
    positions: [
      ["Прошлое", "Вспомни опыт, который повлиял на твой нынешний взгляд."],
      ["Настоящее", "Обрати внимание на выбор, который есть у тебя сейчас."],
      ["Дальнейший путь", "Подумай, какое направление хочешь попробовать на следующей неделе."],
    ],
  },
  {
    id: "career",
    title: "Таро работы и достатка",
    detail: "Пять карт о работе, ресурсах и следующем решении",
    positions: [
      ["Рабочая ситуация", "Кратко вспомни, что знаешь о своём положении или поиске работы."],
      ["Способность", "Подумай о навыке, который можешь показать уже сейчас."],
      ["Возможность", "Назови реальную возможность, которой стоит заняться."],
      ["Препятствие", "Заметь, что отнимает время или силы."],
      ["Действие", "Выбери конкретный звонок, упражнение или решение."],
    ],
  },
  {
    id: "celtic",
    title: "Кельтский крест",
    detail: "Десять карт, чтобы взглянуть на вопрос с разных сторон",
    positions: [
      ["Суть вопроса", "Вырази суть проблемы в одном предложении."],
      ["Трудность", "Определи, что создаёт больше всего напряжения."],
      ["Корень", "Вспомни опыт или потребность, которые могут быть связаны с этим вопросом."],
      ["Недавнее прошлое", "Вспомни событие, которое изменило ситуацию."],
      ["Цель", "Уточни, какая перемена для тебя важна."],
      ["Ближайшее будущее", "Выбери простой признак, по которому оценишь прогресс."],
      ["Твоя роль", "Выбери дело, начать которое можешь сам."],
      ["Окружение", "Подумай, кто или что может тебе помочь."],
      ["Надежды и тревоги", "Назови отдельно одну надежду и одну тревогу."],
      ["Итог", "Выбери одну из подсказок для следующего шага."],
    ],
  },
  {
    id: "intention",
    title: "Таро одного вопроса",
    detail: "Четыре карты об одном конкретном вопросе",
    positions: [
      ["Формулировка вопроса", "Преврати намерение в ясный вопрос."],
      ["Другой угол зрения", "Запиши объяснение, которое не пришло в голову вначале."],
      ["Что поможет", "Вспомни реальную возможность или ресурс."],
      ["Проверка решения", "Назначь время, чтобы пересмотреть решение и отметить, что удалось узнать."],
    ],
  },
  { id: "hafez", title: "Хафиз и твоё намерение", detail: "Двустишие Хафиза и вопрос для размышления" },
  { id: "dream", title: "Размышление о сне", detail: "Чувство, главный образ и его связь с повседневной жизнью" },
];

const topics = [
  { id: "", label: "Свободное намерение", prompt: "Выбери из подсказок ту, что ближе к твоему намерению." },
  { id: "connection", label: "Отношения и разговор", prompt: "Спроси себя, что можно сказать просто и ясно." },
  { id: "work", label: "Работа и выбор", prompt: "Запиши два реальных варианта и прикинь, сколько времени нужно, чтобы попробовать каждый." },
  { id: "change", label: "Перемены и новое начало", prompt: "Найди небольшую перемену, эффект которой можно заметить за несколько дней." },
  { id: "clarity", label: "Спокойствие и ясность", prompt: "Назови отдельно одно наблюдение, одно толкование и одно чувство." },
];

const verses = [
  {
    text: "Не горюй: пропавший Иосиф вернётся в Ханаан.\nНе горюй: хижина печали однажды станет розовым садом.",
    prompt: "Что даёт тебе надежду сейчас? Что можно улучшить терпением и практикой?",
  },
  {
    text: "Посади дерево дружбы, и оно принесёт сердцу радость.\nВырви росток вражды, пока он не принёс неисчислимых бед.",
    prompt: "Найди одно доброе действие, которое можешь начать сам.",
  },
  {
    text: "Не умирает тот, чьё сердце оживила любовь.\nНаше бессмертие вписано в летопись мира.",
    prompt: "Что для тебя так важно, что хочется уделять этому немного времени каждый день?",
  },
];

const faNumber = new Intl.NumberFormat("ru", { useGrouping: false });
const faDate = new Intl.DateTimeFormat("ru", { dateStyle: "medium", timeStyle: "short" });

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content !== undefined) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function action(label, handler, className = "button") {
  const button = element("button", label, className);
  button.type = "button";
  button.addEventListener("click", handler);
  return button;
}

function heading(parent, label) {
  const title = element("h2", label);
  title.tabIndex = -1;
  parent.append(title);
  return title;
}

function labelFor(control, title) {
  const label = element("label", undefined, "field");
  label.append(element("span", title), control);
  return label;
}

function sample(deck, count) {
  const pool = [...deck];
  for (let index = 0; index < count; index += 1) {
    const randomIndex = index + Math.floor(Math.random() * (pool.length - index));
    [pool[index], pool[randomIndex]] = [pool[randomIndex], pool[index]];
  }
  return pool.slice(0, count);
}

function renderCatalog(root, ctx, focus = false) {
  const panel = element("section", undefined, "panel");
  const title = heading(panel, "Выбери расклад");
  const choices = element("div", undefined, "choice-grid");
  for (const reading of readings) {
    const button = action(reading.title, () => renderSetup(root, ctx, reading), "button choice-button");
    button.replaceChildren(element("strong", reading.title), element("span", reading.detail, "muted"));
    choices.append(button);
  }
  panel.append(element("p", "Символические толкования создаются прямо в браузере.", "muted"), choices);
  root.replaceChildren(panel);
  if (focus) title.focus();
}

function renderSetup(root, ctx, reading, context) {
  const panel = element("section", undefined, "panel advanced-reading");
  const title = heading(panel, reading.title);
  const form = element("form", undefined, "advanced-form");
  const topic = element("select");
  for (const item of topics) {
    const option = element("option", item.label);
    option.value = item.id;
    topic.append(option);
  }
  if (context) topic.value = context.topic.id;

  const note = element("textarea");
  note.rows = 3;
  note.maxLength = 300;
  note.placeholder = reading.id === "dream" ? "Если хочешь, опиши образ или ощущение из сна." : "Если хочешь, сформулируй своё намерение одним предложением.";
  if (context) note.value = context.note;
  const optional = element("details", undefined, "advanced-optional");
  const summary = element("summary", reading.id === "dream" ? "Описание сна (необязательно)" : "Заметка о намерении (необязательно)");
  const privacy = element("p", "Текст заметки виден только на странице этого расклада.", "muted");
  summary.id = "reading-note-label";
  privacy.id = "reading-note-privacy";
  note.setAttribute("aria-labelledby", summary.id);
  note.setAttribute("aria-describedby", privacy.id);
  optional.open = Boolean(note.value);
  optional.append(summary, note, privacy);

  const buttons = element("div", undefined, "toolbar");
  const submitLabel = reading.positions ? "К картам" : "Смотреть толкование";
  const submit = element("button", submitLabel, "button");
  submit.type = "submit";
  buttons.append(submit, action("Назад", () => renderCatalog(root, ctx, true), "button secondary"));

  form.append(labelFor(topic, "Тема"), optional, buttons);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const context = { topic: topics.find((item) => item.id === topic.value), note: note.value.trim() };
    if (reading.positions) {
      renderCardSelection(root, ctx, reading, context);
    } else {
      renderResult(root, ctx, reading, context);
    }
  });
  panel.append(element("p", reading.detail, "muted"), form);
  root.replaceChildren(panel);
  title.focus();
}

function renderCardSelection(root, ctx, reading, context) {
  const panel = element("section", undefined, "panel advanced-reading");
  const title = heading(panel, reading.title);
  const deck = sample(cards, Math.max(12, reading.positions.length + 4));
  const chosen = [];
  const total = reading.positions.length;
  const progress = element("p", undefined, "muted");
  progress.setAttribute("role", "status");
  const grid = element("div", undefined, "deck-grid");
  const nextLabel = () => `Выбрано ${faNumber.format(chosen.length)} из ${faNumber.format(total)}. Следующая карта — для позиции «${reading.positions[chosen.length][0]}».`;
  progress.textContent = nextLabel();

  for (const [index, card] of deck.entries()) {
    const label = `Карта ${faNumber.format(index + 1)}`;
    const button = action("✦", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      button.setAttribute("aria-disabled", "true");
      button.setAttribute("aria-label", `${label}: выбрана карта «${card.name}»`);
      button.classList.add("chosen");
      button.textContent = card.symbol;
      chosen.push(card);
      if (chosen.length === total) {
        renderResult(root, ctx, reading, context, chosen);
        return;
      }
      progress.textContent = nextLabel();
    }, "deck-button");
    button.setAttribute("aria-label", label);
    grid.append(button);
  }
  panel.append(progress, grid, action("К выбору темы", () => renderSetup(root, ctx, reading, context), "button secondary"));
  root.replaceChildren(panel);
  title.focus();
}

function renderResult(root, ctx, reading, context, chosen = []) {
  const panel = element("section", undefined, "panel advanced-reading");
  const title = heading(panel, reading.title);
  if (context.note) {
    const note = element("p", context.note, "advanced-note");
    panel.append(element("p", "Твоя заметка", "muted"), note);
  }
  const result = element("div", undefined, "result-box");
  const historyParts = [];

  if (reading.positions) {
    for (const [index, card] of chosen.entries()) {
      const [position, prompt] = reading.positions[index];
      const cardTitle = `${position} · ${card.name}`;
      const section = element("section", undefined, "card-result");
      section.append(element("h3", cardTitle), element("p", card.meaning), element("p", prompt, "muted"));
      result.append(section);
      historyParts.push(`${cardTitle}\n${card.meaning}\n${prompt}`);
    }
  } else if (reading.id === "hafez") {
    const [verse] = sample(verses, 1);
    const poem = element("blockquote");
    for (const line of verse.text.split("\n")) {
      const verseLine = element("p", line);
      verseLine.dir = "auto";
      if (/^\p{Script=Arabic}/u.test(line)) verseLine.lang = "fa";
      poem.append(verseLine);
    }
    result.append(poem, element("p", "Хафиз", "muted"), element("p", verse.prompt));
    historyParts.push(`${verse.text}\n${verse.prompt}`);
  } else {
    const prompts = [
      "Что ты почувствовал сразу после пробуждения? Возникало ли то же чувство за последние дни?",
      "Какой образ из сна запомнился больше всего? Какие воспоминания или ассоциации он вызывает?",
      "Если пересказать сон с другой точки зрения, что изменится в твоём восприятии?",
    ];
    const list = element("ol");
    for (const prompt of prompts) list.append(element("li", prompt));
    result.append(list);
    historyParts.push(...prompts);
  }

  result.append(element("p", context.topic.prompt));
  historyParts.push(context.topic.prompt);
  panel.append(result, action("Новый расклад", () => renderCatalog(root, ctx, true)));
  root.replaceChildren(panel);
  ctx.record({ title: reading.title, text: historyParts.join("\n\n"), source: "advanced" });
  title.focus();
}

function renderHistory(root, ctx) {
  const panel = element("section", undefined, "panel");
  heading(panel, "Дневник раскладов");
  panel.append(element("p", "Здесь собраны расклады из этого браузера.", "muted"));
  const status = element("p", undefined, "sr-only");
  status.setAttribute("role", "status");
  const list = element("div", undefined, "history-list");

  function updateList() {
    list.replaceChildren();
    const entries = ctx.history();
    if (!entries.length) {
      list.append(element("p", "В дневнике ещё нет раскладов.", "muted"));
      return;
    }
    for (const entry of entries) {
      const row = element("article", undefined, "history-entry result-box");
      const details = element("details");
      const label = element("summary", entry.title);
      details.append(label);
      const date = new Date(entry.createdAt);
      if (Number.isFinite(date.getTime())) {
        const time = element("time", faDate.format(date), "muted");
        time.dateTime = date.toISOString();
        details.append(time);
      }
      for (const section of entry.text.split("\n")) {
        if (section.trim()) details.append(element("p", section));
      }
      const remove = action("Удалить этот расклад", () => {
        ctx.removeRecord(entry.id);
        row.remove();
        status.textContent = "Расклад удалён из дневника.";
        if (!list.children.length) list.append(element("p", "В дневнике ещё нет раскладов.", "muted"));
        const next = list.querySelector("summary");
        if (next) {
          next.focus();
        } else {
          const title = panel.querySelector("h2");
          title.focus();
        }
      }, "button secondary");
      row.append(details, remove);
      list.append(row);
    }
  }

  updateList();
  panel.append(list, status);
  root.replaceChildren(panel);
}

function renderFeedback(root, ctx) {
  const key = "experience-note";
  const panel = element("section", undefined, "panel");
  heading(panel, "Заметка о впечатлениях");
  panel.append(element("p", "Здесь можно записать личные впечатления. Заметка хранится в этом браузере.", "muted"));

  const form = element("form", undefined, "advanced-form");
  const note = element("textarea");
  note.rows = 6;
  note.maxLength = 800;
  note.required = true;
  note.value = ctx.getPreference(key, "");
  const toolbar = element("div", undefined, "toolbar");
  const save = element("button", "Сохранить заметку", "button");
  save.type = "submit";
  const status = element("p", undefined, "muted");
  status.setAttribute("role", "status");

  const remove = action("Удалить заметку", () => {
    ctx.setPreference(key, "");
    note.value = "";
    remove.hidden = true;
    status.textContent = "Заметка удалена.";
    note.focus();
  }, "button secondary");
  remove.hidden = !note.value;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!note.value.trim()) {
      status.textContent = "Напиши текст, чтобы сохранить заметку.";
      note.focus();
      return;
    }
    ctx.setPreference(key, note.value.trim());
    status.textContent = "Заметка сохранена в этом браузере.";
    remove.hidden = false;
  });
  toolbar.append(save, remove);
  form.append(labelFor(note, "Заметка"), toolbar, status);
  panel.append(form);
  root.replaceChildren(panel);
}

export function renderAdvanced(page, root, ctx) {
  if (page === "advanced") {
    const mode = new URLSearchParams(window.location.search).get("mode");
    const reading = readings.find((item) => item.id === mode);
    if (reading) {
      renderSetup(root, ctx, reading);
    } else {
      renderCatalog(root, ctx);
    }
  } else if (page === "account") {
    renderHistory(root, ctx);
  } else if (page === "feedback") {
    renderFeedback(root, ctx);
  }
}
