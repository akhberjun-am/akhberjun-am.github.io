import { cards } from "./tarot-data.mjs";

const readings = [
  {
    id: "love",
    title: "Love Tarot",
    detail: "Five cards for feelings, conversation and the way forward together",
    positions: [
      ["How you feel", "Notice which need feels most important right now."],
      ["What you know about them", "Recall what you've directly seen or heard from them."],
      ["A conversation you've been putting off", "Find one clear question to ask the next time you talk."],
      ["What helps the connection", "Think of one small thing you could actually do."],
      ["The way forward", "Imagine a step that respects how both people feel."],
    ],
  },
  {
    id: "general",
    title: "Tarot Guidance",
    detail: "Three cards for the situation, the obstacle and your next step",
    positions: [
      ["Current situation", "Name one thing about your situation that is already clear."],
      ["Obstacle", "Notice which part is in your hands."],
      ["Next step", "Pick one small thing you could do today."],
    ],
  },
  {
    id: "timeline",
    title: "Past, Present and Future",
    detail: "Three cards to consider the past, the present and the way forward",
    positions: [
      ["Past", "Recall an experience that shaped how you see things today."],
      ["Present", "Notice the choice in front of you right now."],
      ["The way forward", "Consider what direction you'd like to try in the coming week."],
    ],
  },
  {
    id: "career",
    title: "Career Tarot",
    detail: "Five cards for work, resources and your next decision",
    positions: [
      ["Work situation", "Briefly review what you know about your job or job search."],
      ["Strength", "Think of a skill you could demonstrate right now."],
      ["Opportunity", "Identify one real opportunity worth following up on."],
      ["Obstacle", "Notice what's been taking up your time or energy."],
      ["Action", "Choose one specific call, practice session or decision as your next step."],
    ],
  },
  {
    id: "celtic",
    title: "Celtic Cross",
    detail: "Ten cards that explore one subject from several angles",
    positions: [
      ["At the heart of it", "Say what the issue is in one sentence."],
      ["Challenge", "Notice where you've felt the most friction."],
      ["Root", "Recall an experience or need that might have a bearing on this issue."],
      ["Recent past", "Think of something that changed how you understand the issue."],
      ["Goal", "Define a change that would be worth making."],
      ["Near future", "Pick a simple sign you can use to measure progress."],
      ["Your role", "Choose something you can take the initiative on."],
      ["Surroundings", "Think of a person or resource that could help."],
      ["Hopes and worries", "Name one hope and one worry, separately."],
      ["To sum up", "Of the things you've noticed, choose one for your next step."],
    ],
  },
  {
    id: "intention",
    title: "Focus Reading",
    detail: "Four cards for one specific question",
    positions: [
      ["Your question", "Turn your intention into a clear question."],
      ["Another angle worth considering", "Write down one interpretation you hadn't considered at first."],
      ["What helps", "Recall a real opportunity or resource you can use."],
      ["Follow-through", "Set a time to review your decision and what you've learned."],
    ],
  },
  { id: "hafez", title: "Hafez and Your Intention", detail: "A Hafez verse and a question for reflection" },
  { id: "dream", title: "Dream Reflection", detail: "Explore a feeling or central image and how it relates to everyday life" },
];

const topics = [
  { id: "", label: "Open intention", prompt: "Of the things you've noticed, focus on the one closest to your intention." },
  { id: "connection", label: "Relationships and conversation", prompt: "Ask yourself what you could say more simply and clearly." },
  { id: "work", label: "Work and choices", prompt: "Write down two realistic options. How much time would it take to try each one?" },
  { id: "change", label: "Change and new beginnings", prompt: "Find a small change whose effects you could notice within a few days." },
  { id: "clarity", label: "Calm and clarity", prompt: "Name one observation, one interpretation and one feeling separately." },
];

const verses = [
  {
    text: "Lost Joseph will return to Canaan. Do not grieve.\nThis house of sorrow will one day turn into a rose garden. Do not grieve.",
    prompt: "What gives you hope in your current situation? What could improve with patience and practice?",
  },
  {
    text: "Plant the tree of friendship and it will bear your heart's delight.\nUproot the seedling of enmity, for it brings countless sorrows.",
    prompt: "Find one constructive thing you can take the initiative on.",
  },
  {
    text: "No one whose heart comes alive with love ever dies.\nOur endurance is written in the record of the world.",
    prompt: "What matters enough to you that you want to give it a little time every day?",
  },
];

const faNumber = new Intl.NumberFormat("en", { useGrouping: false });
const faDate = new Intl.DateTimeFormat("en", { dateStyle: "medium", timeStyle: "short" });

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
  const title = heading(panel, "Choose a reading");
  const choices = element("div", undefined, "choice-grid");
  for (const reading of readings) {
    const button = action(reading.title, () => renderSetup(root, ctx, reading), "button choice-button");
    button.replaceChildren(element("strong", reading.title), element("span", reading.detail, "muted"));
    choices.append(button);
  }
  panel.append(element("p", "These symbolic readings are generated in your browser.", "muted"), choices);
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
  note.placeholder = reading.id === "dream" ? "If you'd like, write down one image or feeling from the dream." : "If you'd like, put your intention into one sentence.";
  if (context) note.value = context.note;
  const optional = element("details", undefined, "advanced-optional");
  const summary = element("summary", reading.id === "dream" ? "Dream note (optional)" : "Intention note (optional)");
  const privacy = element("p", "Your note only appears in this reading.", "muted");
  summary.id = "reading-note-label";
  privacy.id = "reading-note-privacy";
  note.setAttribute("aria-labelledby", summary.id);
  note.setAttribute("aria-describedby", privacy.id);
  optional.open = Boolean(note.value);
  optional.append(summary, note, privacy);

  const buttons = element("div", undefined, "toolbar");
  const submitLabel = reading.positions ? "Go to cards" : "See reading";
  const submit = element("button", submitLabel, "button");
  submit.type = "submit";
  buttons.append(submit, action("Back", () => renderCatalog(root, ctx, true), "button secondary"));

  form.append(labelFor(topic, "Subject"), optional, buttons);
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
  const nextLabel = () => `${faNumber.format(chosen.length)} of ${faNumber.format(total)} cards selected. Next card: ${reading.positions[chosen.length][0]}.`;
  progress.textContent = nextLabel();

  for (const [index, card] of deck.entries()) {
    const label = `Card ${faNumber.format(index + 1)}`;
    const button = action("✦", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      button.setAttribute("aria-disabled", "true");
      button.setAttribute("aria-label", `${label}: ${card.name}, selected`);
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
  panel.append(progress, grid, action("Back to subject", () => renderSetup(root, ctx, reading, context), "button secondary"));
  root.replaceChildren(panel);
  title.focus();
}

function renderResult(root, ctx, reading, context, chosen = []) {
  const panel = element("section", undefined, "panel advanced-reading");
  const title = heading(panel, reading.title);
  if (context.note) {
    const note = element("p", context.note, "advanced-note");
    panel.append(element("p", "Your note", "muted"), note);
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
    result.append(poem, element("p", "Hafez", "muted"), element("p", verse.prompt));
    historyParts.push(`${verse.text}\n${verse.prompt}`);
  } else {
    const prompts = [
      "What was the first feeling you had on waking? When have you felt that way in the last few days?",
      "Which image stayed with you? What memory or meaning does it carry for you?",
      "If you retold the dream from another point of view, what might change in how you understand it?",
    ];
    const list = element("ol");
    for (const prompt of prompts) list.append(element("li", prompt));
    result.append(list);
    historyParts.push(...prompts);
  }

  result.append(element("p", context.topic.prompt));
  historyParts.push(context.topic.prompt);
  panel.append(result, action("New reading", () => renderCatalog(root, ctx, true)));
  root.replaceChildren(panel);
  ctx.record({ title: reading.title, text: historyParts.join("\n\n"), source: "advanced" });
  title.focus();
}

function renderHistory(root, ctx) {
  const panel = element("section", undefined, "panel");
  heading(panel, "My Tarot Journal");
  panel.append(element("p", "Readings saved in this browser appear here.", "muted"));
  const status = element("p", undefined, "sr-only");
  status.setAttribute("role", "status");
  const list = element("div", undefined, "history-list");

  function updateList() {
    list.replaceChildren();
    const entries = ctx.history();
    if (!entries.length) {
      list.append(element("p", "Your journal has no readings yet.", "muted"));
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
      const remove = action("Delete reading", () => {
        ctx.removeRecord(entry.id);
        row.remove();
        status.textContent = "Reading deleted from your journal.";
        if (!list.children.length) list.append(element("p", "Your journal has no readings yet.", "muted"));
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
  heading(panel, "A note about your experience");
  panel.append(element("p", "Write a personal note about your experience. It stays in this browser.", "muted"));

  const form = element("form", undefined, "advanced-form");
  const note = element("textarea");
  note.rows = 6;
  note.maxLength = 800;
  note.required = true;
  note.value = ctx.getPreference(key, "");
  const toolbar = element("div", undefined, "toolbar");
  const save = element("button", "Save note", "button");
  save.type = "submit";
  const status = element("p", undefined, "muted");
  status.setAttribute("role", "status");

  const remove = action("Clear note", () => {
    ctx.setPreference(key, "");
    note.value = "";
    remove.hidden = true;
    status.textContent = "Note cleared.";
    note.focus();
  }, "button secondary");
  remove.hidden = !note.value;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!note.value.trim()) {
      status.textContent = "Write a note before saving.";
      note.focus();
      return;
    }
    ctx.setPreference(key, note.value.trim());
    status.textContent = "Note saved in this browser.";
    remove.hidden = false;
  });
  toolbar.append(save, remove);
  form.append(labelFor(note, "Note"), toolbar, status);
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
