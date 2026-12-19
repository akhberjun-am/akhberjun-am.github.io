import { cards } from "./tarot-data.mjs";

const readings = [
  {
    id: "love",
    title: "Սիրո Տարո",
    detail: "Հինգ քարտ՝ զգացմունքի, զրույցի և հարաբերության ընթացքի մասին",
    positions: [
      ["Քո զգացողությունը", "Նկատիր, թե որ կարիքն է հիմա քեզ համար առավել կարևոր։"],
      ["Դիմացինի կողմը", "Մտածիր այն մասին, ինչ անձամբ տեսել կամ լսել ես նրանից։"],
      ["Հետաձգված զրույց", "Մի հստակ հարց գտիր՝ հաջորդ զրույցին տալու համար։"],
      ["Ինչն է ամրացնում կապը", "Մտածիր փոքր ու գործնական մի քայլի մասին։"],
      ["Առջևի ճանապարհը", "Պատկերացրու մի քայլ, որը հաշվի է առնում երկուսիդ զգացողությունները։"],
    ],
  },
  {
    id: "general",
    title: "Ուղղություն ցույց տվող Տարո",
    detail: "Երեք քարտ՝ ներկա վիճակի, խոչընդոտի և հաջորդ քայլի մասին",
    positions: [
      ["Ներկա իրավիճակը", "Նշիր մի բան, որն արդեն պարզ է քեզ այս իրավիճակում։"],
      ["Խոչընդոտ", "Նկատիր, թե որ մասն է կախված քեզնից։"],
      ["Հաջորդ քայլը", "Ընտրիր փոքր մի գործ, որ այսօր կարող ես անել։"],
    ],
  },
  {
    id: "timeline",
    title: "Ժամանակի Տարո",
    detail: "Երեք քարտ՝ անցյալի, ներկայի ու առաջիկա ճանապարհի մասին",
    positions: [
      ["Անցյալ", "Հիշիր մի փորձ, որն ազդել է քո այսօրվա հայացքի վրա։"],
      ["Ներկա", "Ուշադրություն դարձրու այն ընտրությանը, որ հիմա առջևումդ է։"],
      ["Առջևի ճանապարհը", "Մտածիր, թե հաջորդ շաբաթ որ ուղղությունը կուզես փորձել։"],
    ],
  },
  {
    id: "career",
    title: "Աշխատանքի ու վաստակի Տարո",
    detail: "Հինգ քարտ՝ աշխատանքի, միջոցների և հաջորդ որոշման մասին",
    positions: [
      ["Աշխատանքի պայմանները", "Կարճ հիշիր այն, ինչ գիտես աշխատանքիդ կամ որոնմանդ մասին։"],
      ["Կարողություն", "Մտածիր մի հմտության մասին, որ հիմա կարող ես ցույց տալ։"],
      ["Հնարավորություն", "Առանձնացրու իրական մի հնարավորություն, որին արժե հետևել։"],
      ["Խոչընդոտ", "Նկատիր, թե ինչն է խլում ժամանակդ կամ ուժդ։"],
      ["Գործողություն", "Հաջորդ քայլի համար ընտրիր կոնկրետ զանգ, վարժություն կամ որոշում։"],
    ],
  },
  {
    id: "celtic",
    title: "Կելտական խաչ",
    detail: "Տասը քարտ՝ մի թեման տարբեր կողմերից դիտելու համար",
    positions: [
      ["Հարցի առանցքը", "Խնդիրը ձևակերպիր մեկ նախադասությամբ։"],
      ["Դժվարություն", "Նկատիր, թե որ մասն է ամենից շատ լարվածություն առաջացնում։"],
      ["Արմատը", "Հիշիր մի փորձ կամ կարիք, որը կարող է առնչվել խնդրին։"],
      ["Մոտ անցյալ", "Անդրադարձիր մի դեպքի, որը փոխեց խնդրի պատկերը։"],
      ["Նպատակ", "Որոշիր, թե որ փոփոխությունն է քեզ համար կարևոր։"],
      ["Մոտ ապագա", "Ընտրիր մի պարզ նշան, որով կչափես առաջընթացը։"],
      ["Քո դերը", "Ընտրիր մի գործ, որի սկիզբը կախված է քեզնից։"],
      ["Միջավայրը", "Նայիր՝ ով կամ ինչ հնարավորություն կարող է օգնել քեզ։"],
      ["Հույսեր և մտահոգություններ", "Առանձին նշիր մեկ հույս ու մեկ մտահոգություն։"],
      ["Ամփոփում", "Մտքերից մեկն ընտրիր հաջորդ քայլիդ համար։"],
    ],
  },
  {
    id: "intention",
    title: "Մի հարցի Տարո",
    detail: "Չորս քարտ՝ մեկ կոնկրետ հարցի մասին",
    positions: [
      ["Հարցի ձևակերպումը", "Մտադրությունդ վերածիր մի հստակ հարցի։"],
      ["Մյուս տեսանկյունը", "Գրիր մի տեսակետ, որ սկզբում մտքովդ չէր անցել։"],
      ["Ինչն է օգնում", "Հիշիր իրական մի հնարավորություն կամ միջոց։"],
      ["Հետադարձ հայացք", "Ժամանակ որոշիր՝ վերանայելու որոշումդ ու քաղած դասերը։"],
    ],
  },
  { id: "hafez", title: "Հաֆեզն ու քո մտադրությունը", detail: "Հաֆեզի մեկ երկտող և հարց՝ մտորելու համար" },
  { id: "dream", title: "Մտորում երազի շուրջ", detail: "Երազի զգացմունքը, գլխավոր պատկերը և կապն առօրյայի հետ" },
];

const topics = [
  { id: "", label: "Ազատ մտադրություն", prompt: "Մտքերից ընտրիր այն, որն ամենից մոտ է մտադրությանդ։" },
  { id: "connection", label: "Հարաբերություններ և երկխոսություն", prompt: "Հարցրու ինքդ քեզ՝ ի՞նչ կարող եմ ասել պարզ ու հստակ։" },
  { id: "work", label: "Աշխատանք և ընտրություն", prompt: "Գրիր երկու իրական տարբերակ և գնահատիր, թե որքան ժամանակ է պետք յուրաքանչյուրը փորձելու համար։" },
  { id: "change", label: "Փոփոխություն և նոր սկիզբ", prompt: "Գտիր փոքր մի փոփոխություն, որի ազդեցությունը կտեսնես մի քանի օրից։" },
  { id: "clarity", label: "Հանգստություն և հստակություն", prompt: "Առանձին նշիր մեկ դիտարկում, մեկ մեկնաբանություն և մեկ զգացում։" },
];

const verses = [
  {
    text: "یوسف گمگشته بازآید به کنعان غم مخور\nکلبهٔ احزان شود روزی گلستان غم مخور",
    prompt: "Ի՞նչն է քեզ հույս տալիս այս իրավիճակում։ Ո՞ր մասը կարող ես լավացնել համբերությամբ ու փորձով։",
  },
  {
    text: "درخت دوستی بنشان که کام دل به بار آرد\nنهال دشمنی برکن که رنج بی‌شمار آرد",
    prompt: "Թեմայի շուրջ գտիր մի կառուցողական քայլ, որը կարող ես նախաձեռնել։",
  },
  {
    text: "هرگز نمیرد آن که دلش زنده شد به عشق\nثبت است بر جریدهٔ عالم دوام ما",
    prompt: "Ի՞նչն է քեզ համար այնքան արժեքավոր, որ կուզես ամեն օր մի փոքր ժամանակ հատկացնել դրան։",
  },
];

const faNumber = new Intl.NumberFormat("hy", { useGrouping: false });
const faDate = new Intl.DateTimeFormat("hy", { dateStyle: "medium", timeStyle: "short" });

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
  const title = heading(panel, "Ընտրիր ընթերցման եղանակը");
  const choices = element("div", undefined, "choice-grid");
  for (const reading of readings) {
    const button = action(reading.title, () => renderSetup(root, ctx, reading), "button choice-button");
    button.replaceChildren(element("strong", reading.title), element("span", reading.detail, "muted"));
    choices.append(button);
  }
  panel.append(element("p", "Խորհրդանշական ընթերցումները կազմվում են այս բրաուզերում։", "muted"), choices);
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
  note.placeholder = reading.id === "dream" ? "Եթե ուզում ես, գրիր երազից մի պատկեր կամ զգացում։" : "Եթե ուզում ես, մեկ նախադասությամբ գրիր մտադրությունդ։";
  if (context) note.value = context.note;
  const optional = element("details", undefined, "advanced-optional");
  const summary = element("summary", reading.id === "dream" ? "Երազի նշում (ըստ ցանկության)" : "Մտադրության նշում (ըստ ցանկության)");
  const privacy = element("p", "Նշման տեքստը երևում է միայն այս ընթերցման էջում։", "muted");
  summary.id = "reading-note-label";
  privacy.id = "reading-note-privacy";
  note.setAttribute("aria-labelledby", summary.id);
  note.setAttribute("aria-describedby", privacy.id);
  optional.open = Boolean(note.value);
  optional.append(summary, note, privacy);

  const buttons = element("div", undefined, "toolbar");
  const submitLabel = reading.positions ? "Անցնել քարտերին" : "Տեսնել ընթերցումը";
  const submit = element("button", submitLabel, "button");
  submit.type = "submit";
  buttons.append(submit, action("Վերադառնալ", () => renderCatalog(root, ctx, true), "button secondary"));

  form.append(labelFor(topic, "Թեմա"), optional, buttons);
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
  const nextLabel = () => `Ընտրված է ${faNumber.format(chosen.length)} քարտ՝ ${faNumber.format(total)}-ից։ Հաջորդ քարտը «${reading.positions[chosen.length][0]}» դիրքի համար է։`;
  progress.textContent = nextLabel();

  for (const [index, card] of deck.entries()) {
    const label = `Քարտ ${faNumber.format(index + 1)}`;
    const button = action("✦", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      button.setAttribute("aria-disabled", "true");
      button.setAttribute("aria-label", `${label}. ընտրվեց «${card.name}»`);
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
  panel.append(progress, grid, action("Վերադառնալ թեմային", () => renderSetup(root, ctx, reading, context), "button secondary"));
  root.replaceChildren(panel);
  title.focus();
}

function renderResult(root, ctx, reading, context, chosen = []) {
  const panel = element("section", undefined, "panel advanced-reading");
  const title = heading(panel, reading.title);
  if (context.note) {
    const note = element("p", context.note, "advanced-note");
    panel.append(element("p", "Քո նշումը", "muted"), note);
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
    result.append(poem, element("p", "Հաֆեզ", "muted"), element("p", verse.prompt));
    historyParts.push(`${verse.text}\n${verse.prompt}`);
  } else {
    const prompts = [
      "Ո՞րն էր առաջին զգացումդ արթնանալուց հետո։ Վերջին օրերին որտե՞ղ ես նույնը զգացել։",
      "Երազի ո՞ր պատկերն էր ամենից վառը։ Այն ի՞նչ հիշողություն կամ նշանակություն ունի քեզ համար։",
      "Եթե նույն երազը պատմես մեկ այլ տեսանկյունից, ի՞նչ կփոխվի քո ընկալման մեջ։",
    ];
    const list = element("ol");
    for (const prompt of prompts) list.append(element("li", prompt));
    result.append(list);
    historyParts.push(...prompts);
  }

  result.append(element("p", context.topic.prompt));
  historyParts.push(context.topic.prompt);
  panel.append(result, action("Նոր ընթերցում", () => renderCatalog(root, ctx, true)));
  root.replaceChildren(panel);
  ctx.record({ title: reading.title, text: historyParts.join("\n\n"), source: "advanced" });
  title.focus();
}

function renderHistory(root, ctx) {
  const panel = element("section", undefined, "panel");
  heading(panel, "Իմ Տարոյի օրագիրը");
  panel.append(element("p", "Այստեղ կտեսնես այս բրաուզերի ընթերցումները։", "muted"));
  const status = element("p", undefined, "sr-only");
  status.setAttribute("role", "status");
  const list = element("div", undefined, "history-list");

  function updateList() {
    list.replaceChildren();
    const entries = ctx.history();
    if (!entries.length) {
      list.append(element("p", "Օրագրումդ դեռ ընթերցում չկա։", "muted"));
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
      const remove = action("Ջնջել այս ընթերցումը", () => {
        ctx.removeRecord(entry.id);
        row.remove();
        status.textContent = "Ընթերցումը ջնջվեց օրագրից։";
        if (!list.children.length) list.append(element("p", "Օրագրումդ դեռ ընթերցում չկա։", "muted"));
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
  heading(panel, "Նշում փորձի մասին");
  panel.append(element("p", "Այստեղ կարող ես անձնական նշում գրել քո փորձի մասին։ Նշումը պահվում է միայն այս բրաուզերում։", "muted"));

  const form = element("form", undefined, "advanced-form");
  const note = element("textarea");
  note.rows = 6;
  note.maxLength = 800;
  note.required = true;
  note.value = ctx.getPreference(key, "");
  const toolbar = element("div", undefined, "toolbar");
  const save = element("button", "Պահել նշումը", "button");
  save.type = "submit";
  const status = element("p", undefined, "muted");
  status.setAttribute("role", "status");

  const remove = action("Ջնջել նշումը", () => {
    ctx.setPreference(key, "");
    note.value = "";
    remove.hidden = true;
    status.textContent = "Նշումը ջնջվեց։";
    note.focus();
  }, "button secondary");
  remove.hidden = !note.value;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!note.value.trim()) {
      status.textContent = "Պահելու համար նախ նշում գրիր։";
      note.focus();
      return;
    }
    ctx.setPreference(key, note.value.trim());
    status.textContent = "Նշումը պահվեց այս բրաուզերում։";
    remove.hidden = false;
  });
  toolbar.append(save, remove);
  form.append(labelFor(note, "Նշում"), toolbar, status);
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
