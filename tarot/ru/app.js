"use strict";

const readings = [
  {
    glyph: "♡",
    title: "Влюблённые",
    relationship: "Подумай об общем желании. Если каждый скажет, что для него важно, вам будет легче найти подходящий обоим путь.",
    gettingToKnow: "Симпатия может стать началом знакомства. Расскажи о том, что тебе действительно важно, и посмотри, как пойдёт разговор.",
  },
  {
    glyph: "✧",
    title: "Звезда",
    relationship: "После трудного дня тёплое приветствие или немного времени вдвоём напомнит, почему вам хорошо вместе.",
    gettingToKnow: "Пусть любопытство подскажет следующий шаг. Спроси о том, что человеку нравится.",
  },
  {
    glyph: "☾",
    title: "Луна",
    relationship: "Когда что-то остаётся неясным, мы заполняем пробелы догадками. Если вопрос не даёт покоя, выбери спокойный момент и задай его.",
    gettingToKnow: "Если сообщение можно понять по-разному, сделай паузу. Несколько разговоров помогут лучше узнать человека.",
  },
  {
    glyph: "☉",
    title: "Солнце",
    relationship: "Для маленьких радостей стоит найти время. Выбери сегодня занятие, которое нравится вам обоим.",
    gettingToKnow: "Предложи встретиться там, где тебе комфортно. Проще знакомиться, когда можно быть собой.",
  },
  {
    glyph: "◇",
    title: "Умеренность",
    relationship: "Если у вас разный ритм, выделите время друг для друга и время для себя. Спроси, какое равновесие устроит партнёра.",
    gettingToKnow: "Знакомство может развиваться маленькими шагами. Дай себе время понять, какой темп тебе подходит.",
  },
  {
    glyph: "♧",
    title: "Императрица",
    relationship: "Небольшой знак заботы может сблизить вас. Если тебе тоже нужно внимание, скажи об этом прямо.",
    gettingToKnow: "Забота начинается с внимания к деталям. Заметь, какое ощущение осталось у тебя после встречи.",
  },
  {
    glyph: "✦",
    title: "Сила",
    relationship: "Иногда смелость — спокойно сказать, что тебя задело. Расскажи о своём опыте и выслушай ответ.",
    gettingToKnow: "Сказать, что для тебя приемлемо, — часть знакомства. Ясная граница может упростить разговор.",
  },
  {
    glyph: "○",
    title: "Мир",
    relationship: "Вспомните, какой путь уже прошли вместе. Может быть, вы захотите принять небольшое совместное решение о том, что дальше.",
    gettingToKnow: "Расскажи о давних увлечениях и повседневной жизни. Новое знакомство может естественно в неё вписаться.",
  },
  {
    glyph: "♢",
    title: "Двойка Кубков",
    relationship: "Найди время, чтобы каждый мог высказаться. Спроси: «Что могло бы сейчас улучшить наши отношения?»",
    gettingToKnow: "Заметь, насколько разговор взаимный. Если вы оба задаёте вопросы и слушаете с интересом, продолжайте.",
  },
  {
    glyph: "❀",
    title: "Шестёрка Кубков",
    relationship: "Вспомни что-то общее и спроси, какой момент до сих пор дорог партнёру. Возможно, это подскажет идею для свидания.",
    gettingToKnow: "Ощущение близости уже с первых встреч может радовать. Сохраняй интерес и узнавай человека в разных обстоятельствах.",
  },
  {
    glyph: "♕",
    title: "Рыцарь Кубков",
    relationship: "Если осталось что-то тёплое невысказанное, сформулируй это коротко и конкретно. Вспомни один поступок партнёра за сегодня.",
    gettingToKnow: "Если хочешь увидеться снова, предложи простой план. Дай человеку время спокойно ответить.",
  },
  {
    glyph: "✺",
    title: "Туз Кубков",
    relationship: "Если хочется свежих впечатлений, немного измени привычное свидание. Даже новый маршрут для прогулки может оживить разговор.",
    gettingToKnow: "За новым чувством можно пойти с любопытством. Если хочется ещё одной встречи, предложи простой и короткий план.",
  },
  {
    glyph: "◐",
    title: "Верховная Жрица",
    relationship: "Подумай о том, что давно держишь в себе. Одна записанная фраза может прояснить, чего ты ждёшь от спокойного разговора.",
    gettingToKnow: "После встречи прислушайся к себе. В какой момент говорить было легче всего?",
  },
  {
    glyph: "♔",
    title: "Король Кубков",
    relationship: "Если предстоит непростой разговор, сделай паузу и опиши своё чувство одной простой фразой. Найди время и для ответа.",
    gettingToKnow: "Представь, что рядом с человеком тебе и радостно, и спокойно. В какой момент знакомства тебе было легче быть собой?",
  },
  {
    glyph: "⚖",
    title: "Справедливость",
    relationship: "Вспомни договорённость, которую вы давно не обсуждали. Возможно, её стоит пересмотреть с учётом ваших сегодняшних желаний.",
    gettingToKnow: "Обрати внимание, совпадают ли слова с поступками, которые ты видишь. Что поможет спокойнее продолжить знакомство?",
  },
  {
    glyph: "⋆",
    title: "Отшельник",
    relationship: "Выдели час для себя и подумай, что хотелось бы снова пережить вместе. Подсказкой может стать небольшое воспоминание.",
    gettingToKnow: "Если нужно время для решения, дай себе день. Потом спроси себя, что тебе действительно интересно узнать на следующей встрече.",
  },
  {
    glyph: "⟲",
    title: "Колесо Фортуны",
    relationship: "Если дни стали похожи друг на друга, привнесите в следующее свидание что-то новое. Даже другое кафе может изменить ход разговора.",
    gettingToKnow: "Небольшая перемена в плане помогает увидеть человека с новой стороны. Предложи на следующую встречу то, что радует тебя.",
  },
  {
    glyph: "◆",
    title: "Колесница",
    relationship: "Если тебя занимают сразу несколько тем, выбери одну для разговора. С ясным пожеланием легче найти следующий шаг.",
    gettingToKnow: "Если хочешь встретиться снова, предложи конкретное время. Дай человеку подумать и продолжай жить по своим планам.",
  },
  {
    glyph: "⟡",
    title: "Четвёрка Жезлов",
    relationship: "Вспомни небольшое дело, с которым вы справились вместе на этой неделе. Можно отметить его чашкой чая вдвоём или доброй запиской.",
    gettingToKnow: "Простая встреча там, где обоим уютно, даёт больше возможностей узнать друг друга. Где вам будет удобно поговорить?",
  },
  {
    glyph: "⊙",
    title: "Семёрка Пентаклей",
    relationship: "Вспомни маленькую привычку, которая постепенно улучшила ваши отношения. Хочется ли уделить ей время и на этой неделе?",
    gettingToKnow: "Дай знакомству время и заметь, что вы узнаёте друг о друге за несколько встреч. Какой вопрос пока остаётся открытым?",
  },
  {
    glyph: "♝",
    title: "Паж Кубков",
    relationship: "Если что-то сегодня напомнило тебе о партнёре, поделись этим в тёплом сообщении. Мелочи нередко становятся поводом для разговора.",
    gettingToKnow: "Расскажи забавную историю или упомяни маленькое увлечение. Эта простая тема может вывести беседу за рамки привычных вопросов.",
  },
  {
    glyph: "⚔",
    title: "Королева Мечей",
    relationship: "Если тебя задели слова, приведи конкретный пример и скажи, что почувствовалось. Затем объясни, что поможет вам продолжить разговор.",
    gettingToKnow: "В подходящий момент обозначь одну важную для тебя границу. Заметь, насколько тебе комфортно говорить после этого.",
  },
];

const picker = document.querySelector("#picker");
const pickerTitle = document.querySelector("#choose-title");
const deck = document.querySelector(".deck");
const cardButtons = [...deck.querySelectorAll("[data-card]")];
const shuffleButton = document.querySelector("#shuffle");
const previousCardButton = document.querySelector("#previous-card");
const nextCardButton = document.querySelector("#next-card");
const chooseCardButton = document.querySelector("#choose-active-card");
const deckPosition = document.querySelector("#deck-position");
const result = document.querySelector("#result");
const resultTitle = document.querySelector("#result-title");
const resultMode = document.querySelector("#result-mode");
const resultText = document.querySelector("#result-text");
const resultIcon = document.querySelector("#result-icon");
const againButton = document.querySelector("#again");
const copyButton = document.querySelector("#copy");
const status = document.querySelector("#status");

const modeInputs = [...picker.querySelectorAll('input[name="mode"]')];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const persianNumber = new Intl.NumberFormat("ru");
const flipDuration = 620;
const riffleDuration = 1650;

let lastReading;
let finishPendingReveal;
let shuffleAnimations = [];
let cardsInOrder = [...cardButtons];
let activeIndex = -1;
let availableReadings = dealReadings();

function dealReadings() {
  const pool = readings.filter((reading) => reading !== lastReading);
  return new Map(cardButtons.map((button) => {
    const index = Math.floor(Math.random() * pool.length);
    return [button, pool.splice(index, 1)[0]];
  }));
}

function publishResult(reading, selectedMode) {
  lastReading = reading;
  resultMode.textContent = selectedMode === "relationship" ? "Расклад на отношения" : "Расклад на знакомство";
  resultTitle.textContent = reading.title;
  resultText.textContent = reading[selectedMode];
  resultIcon.textContent = reading.glyph;
  copyButton.textContent = "Копировать результат";

  status.textContent = "";
  picker.hidden = true;
  result.hidden = false;
  resultTitle.focus();
  document.dispatchEvent(new CustomEvent("reading:completed", {
    detail: { title: reading.title, text: resultText.textContent, source: "Таро любви" },
  }));
}

function setPickerBusy(busy) {
  deck.classList.toggle("is-revealing", busy);
  updateControls();
}

function updateControls() {
  const busy = deck.classList.contains("is-revealing") || deck.classList.contains("is-mixing");
  if (busy) deck.setAttribute("aria-busy", "true");
  else deck.removeAttribute("aria-busy");
  for (const button of [...cardButtons, shuffleButton]) {
    if (busy) button.setAttribute("aria-disabled", "true");
    else button.removeAttribute("aria-disabled");
  }
  chooseCardButton.setAttribute("aria-disabled", String(busy || activeIndex < 0));
  previousCardButton.setAttribute("aria-disabled", String(busy || activeIndex === 0));
  nextCardButton.setAttribute("aria-disabled", String(busy || activeIndex === cardsInOrder.length - 1));
  modeInputs.forEach((input) => { input.disabled = busy; });
}

function isBusy() {
  return Boolean(finishPendingReveal || shuffleAnimations.length);
}

function cardLabel(index) {
  return `Карта ${persianNumber.format(index + 1)} из ${persianNumber.format(cardsInOrder.length)}`;
}

function setActiveCard(index, focus = false) {
  const previous = cardsInOrder[Math.max(0, activeIndex)];
  previous.classList.remove("is-active");
  previous.tabIndex = -1;
  activeIndex = index === null ? -1 : Math.max(0, Math.min(cardsInOrder.length - 1, index));
  const tabStop = cardsInOrder[Math.max(0, activeIndex)];
  tabStop.classList.toggle("is-active", activeIndex >= 0);
  tabStop.tabIndex = 0;
  const label = activeIndex < 0 ? `Карт в колоде: ${persianNumber.format(cardsInOrder.length)}` : cardLabel(activeIndex);
  if (deckPosition.textContent !== label) deckPosition.textContent = label;
  updateControls();
  if (focus) tabStop.focus({ preventScroll: true });
}

function layoutCards() {
  cardsInOrder.forEach((button, index) => {
    button.style.setProperty("--deck-index", String(index));
    button.setAttribute("aria-label", cardLabel(index));
    button.classList.remove("is-active");
    button.tabIndex = -1;
  });
  setActiveCard(null);
}

function stepActiveCard(step) {
  if (isBusy()) return;
  if (activeIndex < 0) {
    setActiveCard(step < 0 ? cardsInOrder.length - 1 : 0);
  } else {
    setActiveCard(activeIndex + step);
  }
}

function navigateDeck(event) {
  if (!cardButtons.includes(event.target) || event.altKey || event.ctrlKey || event.metaKey) return;
  const rtl = getComputedStyle(deck).direction === "rtl";
  const from = activeIndex < 0 ? cardsInOrder.indexOf(event.target) : activeIndex;
  const positions = {
    ArrowLeft: from + (rtl ? 1 : -1),
    ArrowRight: from + (rtl ? -1 : 1),
    Home: 0,
    End: cardsInOrder.length - 1,
  };
  if (!Object.hasOwn(positions, event.key)) return;
  event.preventDefault();
  if (!isBusy()) setActiveCard(positions[event.key], true);
}

function effectsEnabled() {
  return !reducedMotion.matches && document.documentElement.dataset.motion !== "off";
}

function notifyEffect(name, target) {
  document.dispatchEvent(new CustomEvent("reading:" + name, { detail: { target } }));
}

function revealReading(button) {
  if (isBusy()) return;

  const selectedMode = document.querySelector('input[name="mode"]:checked').value;
  const reading = availableReadings.get(button);
  const face = button.querySelector(".card-face-mark");
  setActiveCard(cardsInOrder.indexOf(button));

  if (!effectsEnabled() || !face) {
    notifyEffect("reveal", button);
    publishResult(reading, selectedMode);
    return;
  }

  face.textContent = reading.glyph;
  setPickerBusy(true);
  status.textContent = "Карта переворачивается.";
  button.classList.add("is-revealed");

  let deadline;
  function finish(event) {
    if (event?.animationName && event.animationName !== "love-card-turn") return;
    clearTimeout(deadline);
    button.removeEventListener("animationend", finish);
    finishPendingReveal = undefined;
    publishResult(reading, selectedMode);
    button.classList.remove("is-revealed");
    setPickerBusy(false);
  }

  finishPendingReveal = finish;
  button.addEventListener("animationend", finish);
  deadline = window.setTimeout(finish, flipDuration + 60);
  notifyEffect("reveal", button);
}

function stopShuffle() {
  const animations = shuffleAnimations;
  shuffleAnimations = [];
  for (const animation of animations) animation.cancel();
  deck.classList.remove("is-mixing");
  updateControls();
}

function riffleCards(current) {
  const nearMiddle = Math.floor(current.length / 2) + Math.floor(Math.random() * 5) - 2;
  const cut = Math.max(1, Math.min(current.length - 1, nearMiddle));
  const first = current.slice(0, cut);
  const second = current.slice(cut);
  const order = [];
  let left = 0;
  let right = 0;

  while (left < first.length && right < second.length) {
    const remainingFirst = first.length - left;
    const remaining = current.length - order.length;
    if (Math.random() < remainingFirst / remaining) order.push(first[left++]);
    else order.push(second[right++]);
  }
  order.push(...first.slice(left), ...second.slice(right));

  // If every card from the first packet fell before the second, drop the
  // second packet's first card earlier without changing either packet's order.
  if (order[cut] === second[0]) {
    order.splice(cut, 1);
    order.splice(Math.floor(Math.random() * cut), 0, second[0]);
  }

  return { first, second, order };
}

function measureCard(button) {
  const rect = button.getBoundingClientRect();
  const style = getComputedStyle(button);
  const transform = style.transform === "none" ? "" : style.transform;
  const matrix = transform.slice(transform.indexOf("(") + 1).split(",");
  return {
    transform,
    angle: matrix.length >= 2 ? Math.atan2(Number(matrix[1]), Number(matrix[0])) * 180 / Math.PI : 0,
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    zIndex: Number.parseInt(style.zIndex, 10) || 0,
  };
}

function animateRiffle(first, second, previous) {
  const metrics = new Map(cardsInOrder.map((button) => [button, measureCard(button)]));
  const stages = new Map();
  // At the opening of an RTL fan the first packet starts on the right.
  const rightward = getComputedStyle(deck).direction === "rtl" ? 1 : -1;
  first.forEach((button, rank) => stages.set(button, { side: rightward, rank }));
  second.forEach((button, rank) => stages.set(button, { side: -rightward, rank }));
  const centerCard = cardsInOrder[Math.floor(cardsInOrder.length / 2)];
  const center = metrics.get(centerCard);
  const rect = deck.getBoundingClientRect();
  const cardWidth = centerCard.offsetWidth;
  const farSide = Math.min(rect.width * .26, cardWidth * 1.04);
  const nearSide = cardWidth * .43;
  const stackX = rect.left + rect.width / 2;
  const stackY = center.y + 4;

  return cardsInOrder.map((button, index) => {
    const start = previous.get(button);
    const finish = metrics.get(button);
    const { side, rank } = stages.get(button);
    const layer = rank * .39;
    const dropAt = .335 + index / Math.max(1, cardsInOrder.length - 1) * .328;
    const pose = (offset, x, y, angle, zIndex, scale = 1) => ({
      offset,
      transform: `translate3d(${x - finish.x}px, ${y - finish.y}px, 0) ${finish.transform} rotate(${angle - finish.angle}deg) scale(${scale})`,
      zIndex: String(zIndex),
    });

    return button.animate([
      pose(0, start.x, start.y, start.angle, start.zIndex),
      pose(.205, stackX + side * (farSide + layer), stackY + layer, side * 12, 26 + rank, .93),
      pose(.296, stackX + side * (nearSide + layer), stackY - 2 + layer, side * 9, 26 + rank, .94),
      pose(dropAt, stackX + side * (nearSide + layer), stackY - 2 + layer, side * 9, 26 + rank, .94),
      pose(dropAt + .073, stackX + side * 8, stackY - index * .31, side * 5, 54 + index, .97),
      pose(.77, stackX, stackY - index * .27, side * 2, 54 + index, .98),
      pose(.836, stackX, stackY - index * .24, 0, 54 + index, .99),
      { offset: 1, transform: finish.transform || "none", zIndex: String(finish.zIndex) },
    ], {
      duration: riffleDuration,
      easing: "linear",
      fill: "both",
    });
  });
}

function shuffleDeck() {
  if (isBusy() || cardsInOrder.length < 2) return;
  const { first, second, order } = riffleCards(cardsInOrder);
  const canAnimate = effectsEnabled() && typeof cardsInOrder[0].animate === "function";
  const positions = canAnimate
    ? new Map(cardsInOrder.map((button) => [button, measureCard(button)]))
    : null;
  const focusWasInDeck = cardButtons.includes(document.activeElement);

  if (positions) deck.classList.add("is-mixing");
  cardsInOrder = order;
  deck.append(...cardsInOrder);
  layoutCards();
  if (focusWasInDeck) cardsInOrder[0].focus({ preventScroll: true });

  if (positions) {
    const animations = animateRiffle(first, second, positions);
    shuffleAnimations = animations;
    Promise.allSettled(animations.map((animation) => animation.finished)).then(() => {
      if (shuffleAnimations !== animations) return;
      stopShuffle();
      status.textContent = "Карты перемешаны.";
    });
  }

  notifyEffect("shuffle", deck);
  status.textContent = positions ? "Перемешиваем карты…" : "Карты перемешаны.";
}

function restartReading() {
  availableReadings = dealReadings();
  stopShuffle();
  setActiveCard(null);
  status.textContent = "";
  result.hidden = true;
  picker.hidden = false;
  pickerTitle.focus();
}

function updateMotionPreference() {
  if (effectsEnabled()) return;
  const wasShuffling = shuffleAnimations.length > 0;
  stopShuffle();
  if (wasShuffling) status.textContent = "Карты перемешаны.";
  finishPendingReveal?.();
}

reducedMotion.addEventListener("change", updateMotionPreference);
document.addEventListener("effects:change", updateMotionPreference);

function selectResultText() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.setStartBefore(resultTitle);
  range.setEndAfter(resultText);
  selection.removeAllRanges();
  selection.addRange(range);
}

async function copyReading() {
  const text = [`Таро любви — ${resultTitle.textContent}`, resultText.textContent].join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Скопировано";
    status.textContent = "Толкование карты скопировано.";
  } catch {
    selectResultText();
    copyButton.textContent = "Текст выделен.";
    status.textContent = "Скопируй выделенный текст через меню браузера.";
  }
}

cardButtons.forEach((button) => {
  button.addEventListener("click", () => revealReading(button));
});
deck.addEventListener("keydown", navigateDeck);
previousCardButton.addEventListener("click", () => stepActiveCard(-1));
nextCardButton.addEventListener("click", () => stepActiveCard(1));
chooseCardButton.addEventListener("click", () => {
  if (activeIndex >= 0) revealReading(cardsInOrder[activeIndex]);
});
shuffleButton.addEventListener("click", shuffleDeck);
againButton.addEventListener("click", restartReading);
copyButton.addEventListener("click", copyReading);

layoutCards();
picker.hidden = false;
