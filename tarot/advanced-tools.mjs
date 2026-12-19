import { cards } from "./tarot-data.mjs";

const readings = [
  {
    id: "love",
    title: "تاروت عشق",
    detail: "پنج کارت دربارهٔ احساس، گفت‌وگو و مسیر رابطه",
    positions: [
      ["حال تو", "ببین الان چه نیازی برایت پررنگ‌تر است."],
      ["نگاه به طرف مقابل", "به چیزهایی فکر کن که مستقیماً از او دیده یا شنیده‌ای."],
      ["گفت‌وگوی عقب‌افتاده", "یک سؤال روشن پیدا کن که در گفت‌وگوی بعدی بپرسی."],
      ["چیزی که به پیوند کمک می‌کند", "یک رفتار کوچک و عملی را در نظر بگیر."],
      ["مسیر پیش رو", "تصور کن کدام قدم به حال هر دو نفر احترام می‌گذارد."],
    ],
  },
  {
    id: "general",
    title: "تاروت راه‌نما",
    detail: "سه کارت برای وضع فعلی، مانع و قدم بعدی",
    positions: [
      ["وضعیت فعلی", "یک نکته را نام ببر که همین حالا دربارهٔ موقعیتت روشن است."],
      ["مانع", "ببین کدام بخش در اختیار توست."],
      ["قدم بعدی", "یک کار کوچک انتخاب کن که امروز بتوانی انجامش بدهی."],
    ],
  },
  {
    id: "timeline",
    title: "تاروت زمان",
    detail: "سه کارت برای مرور گذشته، حال و مسیر پیش رو",
    positions: [
      ["گذشته", "تجربه‌ای را به یاد بیاور که روی نگاه امروزت اثر گذاشته است."],
      ["حال", "به انتخابی توجه کن که همین حالا پیش روی توست."],
      ["مسیر پیش رو", "ببین در هفتهٔ آینده می‌خواهی کدام جهت را امتحان کنی."],
    ],
  },
  {
    id: "career",
    title: "تاروت کار و روزی",
    detail: "پنج کارت برای کار، منابع و تصمیم بعدی",
    positions: [
      ["شرایط کار", "آنچه از وضعیت کار یا جست‌وجویت می‌دانی کوتاه مرور کن."],
      ["توانایی", "به مهارتی فکر کن که همین حالا می‌توانی نشانش بدهی."],
      ["فرصت", "یک فرصت واقعی را مشخص کن که ارزش پیگیری دارد."],
      ["مانع", "ببین چه چیزی زمان یا انرژی تو را گرفته است."],
      ["اقدام", "یک تماس، تمرین یا تصمیم مشخص برای قدم بعدی انتخاب کن."],
    ],
  },
  {
    id: "celtic",
    title: "تاروت سلتیک",
    detail: "ده کارت برای بررسی یک موضوع از چند زاویه",
    positions: [
      ["مرکز موضوع", "در یک جمله بگو مسئله چیست."],
      ["چالش", "ببین کدام بخش بیشترین اصطکاک را ایجاد کرده است."],
      ["ریشه", "تجربه یا نیازی را به یاد بیاور که ممکن است به این مسئله ربط داشته باشد."],
      ["گذشتهٔ نزدیک", "اتفاقی را مرور کن که صورت مسئله را تغییر داده است."],
      ["هدف", "مشخص کن چه تغییری برایت ارزش دارد."],
      ["آیندهٔ نزدیک", "یک نشانهٔ ساده تعیین کن که پیشرفت را با آن بسنجی."],
      ["نقش تو", "کاری را انتخاب کن که شروعش به خودت بستگی دارد."],
      ["محیط", "ببین چه کسی یا چه امکانی می‌تواند به تو کمک کند."],
      ["امیدها و نگرانی‌ها", "یک امید و یک نگرانی را جداگانه نام ببر."],
      ["جمع‌بندی", "از میان نکته‌ها، یکی را برای قدم بعدی برگزین."],
    ],
  },
  {
    id: "intention",
    title: "تاروت تک‌نیت",
    detail: "چهار کارت دربارهٔ یک پرسش مشخص",
    positions: [
      ["صورت پرسش", "نیتت را به یک سؤال روشن تبدیل کن."],
      ["زاویهٔ دیگری که ارزش دیدن دارد", "یک برداشتی را بنویس که در آغاز به ذهنت نرسیده بود."],
      ["آنچه کمک می‌کند", "یک امکان یا منبع واقعی را به یاد بیاور."],
      ["پیگیری", "زمانی را برای مرور تصمیم و آنچه یاد گرفته‌ای تعیین کن."],
    ],
  },
  { id: "hafez", title: "حافظ و نیت تو", detail: "بیتی از حافظ همراه با پرسشی برای تأمل" },
  { id: "dream", title: "تأمل دربارهٔ خواب", detail: "بررسی احساس، تصویر اصلی و ارتباط خواب با روزمره" },
];

const topics = [
  { id: "", label: "نیت آزاد", prompt: "از میان نکته‌ها، به موضوعی توجه کن که به نیتت نزدیک‌تر است." },
  { id: "connection", label: "رابطه و گفت‌وگو", prompt: "از خودت بپرس چه حرفی را می‌توانی ساده و روشن بگویی." },
  { id: "work", label: "کار و انتخاب", prompt: "دو گزینهٔ واقعی را بنویس و هزینهٔ زمانیِ امتحان کردن هرکدام را بسنج." },
  { id: "change", label: "تغییر و شروع تازه", prompt: "یک تغییر کوچک پیدا کن که بتوانی اثرش را در چند روز ببینی." },
  { id: "clarity", label: "آرامش و وضوح", prompt: "یک مشاهده، یک برداشت و یک احساس را جداگانه نام ببر." },
];

const verses = [
  {
    text: "یوسف گمگشته بازآید به کنعان غم مخور\nکلبهٔ احزان شود روزی گلستان غم مخور",
    prompt: "در موقعیت فعلی، چه چیزی به تو امید می‌دهد؟ کدام بخش را می‌توانی با صبر و تمرین بهتر کنی؟",
  },
  {
    text: "درخت دوستی بنشان که کام دل به بار آرد\nنهال دشمنی برکن که رنج بی‌شمار آرد",
    prompt: "در این موضوع، یک رفتار سازنده پیدا کن که می‌توانی خودت آغازش کنی.",
  },
  {
    text: "هرگز نمیرد آن که دلش زنده شد به عشق\nثبت است بر جریدهٔ عالم دوام ما",
    prompt: "چه چیزی برای تو چنان باارزش است که دوست داری هر روز کمی از وقتت را به آن بدهی؟",
  },
];

const faNumber = new Intl.NumberFormat("fa", { useGrouping: false });
const faDate = new Intl.DateTimeFormat("fa-IR", { dateStyle: "medium", timeStyle: "short" });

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
  const title = heading(panel, "شیوهٔ خوانش را انتخاب کن");
  const choices = element("div", undefined, "choice-grid");
  for (const reading of readings) {
    const button = action(reading.title, () => renderSetup(root, ctx, reading), "button choice-button");
    button.replaceChildren(element("strong", reading.title), element("span", reading.detail, "muted"));
    choices.append(button);
  }
  panel.append(element("p", "خوانش‌ها به شکل نمادین در همین مرورگر ساخته می‌شوند.", "muted"), choices);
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
  note.placeholder = reading.id === "dream" ? "اگر خواستی، یک تصویر یا احساس از خوابت بنویس." : "اگر خواستی، نیتت را در یک جمله بنویس.";
  if (context) note.value = context.note;
  const optional = element("details", undefined, "advanced-optional");
  const summary = element("summary", reading.id === "dream" ? "یادداشت خواب (اختیاری)" : "یادداشت نیت (اختیاری)");
  const privacy = element("p", "متن یادداشت فقط در صفحهٔ همین خوانش دیده می‌شود.", "muted");
  summary.id = "reading-note-label";
  privacy.id = "reading-note-privacy";
  note.setAttribute("aria-labelledby", summary.id);
  note.setAttribute("aria-describedby", privacy.id);
  optional.open = Boolean(note.value);
  optional.append(summary, note, privacy);

  const buttons = element("div", undefined, "toolbar");
  const submitLabel = reading.positions ? "رفتن به کارت‌ها" : "دیدن خوانش";
  const submit = element("button", submitLabel, "button");
  submit.type = "submit";
  buttons.append(submit, action("بازگشت", () => renderCatalog(root, ctx, true), "button secondary"));

  form.append(labelFor(topic, "موضوع"), optional, buttons);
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
  const nextLabel = () => `${faNumber.format(chosen.length)} از ${faNumber.format(total)} کارت انتخاب شده. کارت بعدی برای «${reading.positions[chosen.length][0]}» است.`;
  progress.textContent = nextLabel();

  for (const [index, card] of deck.entries()) {
    const label = `کارت ${faNumber.format(index + 1)}`;
    const button = action("✦", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      button.setAttribute("aria-disabled", "true");
      button.setAttribute("aria-label", `${label}: ${card.name}، انتخاب شد`);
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
  panel.append(progress, grid, action("بازگشت به موضوع", () => renderSetup(root, ctx, reading, context), "button secondary"));
  root.replaceChildren(panel);
  title.focus();
}

function renderResult(root, ctx, reading, context, chosen = []) {
  const panel = element("section", undefined, "panel advanced-reading");
  const title = heading(panel, reading.title);
  if (context.note) {
    const note = element("p", context.note, "advanced-note");
    panel.append(element("p", "یادداشت تو", "muted"), note);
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
    for (const line of verse.text.split("\n")) poem.append(element("p", line));
    result.append(poem, element("p", "حافظ", "muted"), element("p", verse.prompt));
    historyParts.push(`${verse.text}\n${verse.prompt}`);
  } else {
    const prompts = [
      "اولین احساس پس از بیداری چه بود؟ همان احساس را کجا در این چند روز تجربه کرده‌ای؟",
      "کدام تصویر خواب برایت پررنگ ماند؟ این تصویر برای خودت چه خاطره یا معنایی دارد؟",
      "اگر بخواهی همان خواب را از نگاه دیگری تعریف کنی، چه تغییری در برداشتت ایجاد می‌شود؟",
    ];
    const list = element("ol");
    for (const prompt of prompts) list.append(element("li", prompt));
    result.append(list);
    historyParts.push(...prompts);
  }

  result.append(element("p", context.topic.prompt));
  historyParts.push(context.topic.prompt);
  panel.append(result, action("خوانش تازه", () => renderCatalog(root, ctx, true)));
  root.replaceChildren(panel);
  ctx.record({ title: reading.title, text: historyParts.join("\n\n"), source: "advanced" });
  title.focus();
}

function renderHistory(root, ctx) {
  const panel = element("section", undefined, "panel");
  heading(panel, "دفتر فال من");
  panel.append(element("p", "خوانش‌های این مرورگر را اینجا می‌بینی.", "muted"));
  const status = element("p", undefined, "sr-only");
  status.setAttribute("role", "status");
  const list = element("div", undefined, "history-list");

  function updateList() {
    list.replaceChildren();
    const entries = ctx.history();
    if (!entries.length) {
      list.append(element("p", "هنوز خوانشی در دفترت ثبت نشده.", "muted"));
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
      const remove = action("حذف این خوانش", () => {
        ctx.removeRecord(entry.id);
        row.remove();
        status.textContent = "خوانش از دفتر حذف شد.";
        if (!list.children.length) list.append(element("p", "هنوز خوانشی در دفترت ثبت نشده.", "muted"));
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
  heading(panel, "یادداشت دربارهٔ تجربه");
  panel.append(element("p", "اینجا می‌توانی دربارهٔ تجربه‌ات یادداشت شخصی بنویسی. یادداشت فقط روی همین مرورگر ذخیره می‌شود.", "muted"));

  const form = element("form", undefined, "advanced-form");
  const note = element("textarea");
  note.rows = 6;
  note.maxLength = 800;
  note.required = true;
  note.value = ctx.getPreference(key, "");
  const toolbar = element("div", undefined, "toolbar");
  const save = element("button", "ذخیرهٔ یادداشت", "button");
  save.type = "submit";
  const status = element("p", undefined, "muted");
  status.setAttribute("role", "status");

  const remove = action("پاک کردن یادداشت", () => {
    ctx.setPreference(key, "");
    note.value = "";
    remove.hidden = true;
    status.textContent = "یادداشت پاک شد.";
    note.focus();
  }, "button secondary");
  remove.hidden = !note.value;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!note.value.trim()) {
      status.textContent = "برای ذخیره، یک یادداشت بنویس.";
      note.focus();
      return;
    }
    ctx.setPreference(key, note.value.trim());
    status.textContent = "یادداشت در این مرورگر ذخیره شد.";
    remove.hidden = false;
  });
  toolbar.append(save, remove);
  form.append(labelFor(note, "یادداشت"), toolbar, status);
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
