"use strict";

const readings = [
  {
    glyph: "♡",
    title: "The Lovers",
    relationship: "Think of something you both want. When each of you says what matters most, finding a way that works for both becomes easier.",
    gettingToKnow: "Attraction can open a conversation. Talk about something you genuinely care about and see where the exchange takes you.",
  },
  {
    glyph: "✧",
    title: "The Star",
    relationship: "After a long day, a warm check-in or a little time together can remind you why you enjoy each other's company.",
    gettingToKnow: "Let curiosity guide the next step. A simple question about something they enjoy is a chance to get to know them.",
  },
  {
    glyph: "☾",
    title: "The Moon",
    relationship: "When something is unclear, the mind fills in the gaps. If a question is on your mind, find a quiet moment to ask.",
    gettingToKnow: "If a message could mean several things, pause. A few conversations will give you a clearer picture.",
  },
  {
    glyph: "☉",
    title: "The Sun",
    relationship: "Make room for small joys. Choose something you both enjoy today and use it as a reason to spend time together.",
    gettingToKnow: "Suggest meeting somewhere you feel at ease. Getting to know someone is easier when you can be yourself.",
  },
  {
    glyph: "◇",
    title: "Temperance",
    relationship: "If you move at different rhythms, plan time together and time on your own. Ask what balance feels right to them too.",
    gettingToKnow: "Getting to know someone can happen in small steps. Give yourself time to find a pace that feels comfortable.",
  },
  {
    glyph: "♧",
    title: "The Empress",
    relationship: "One small act of care can bring you closer. If you're also in need of attention, put that wish into words.",
    gettingToKnow: "Care begins with noticing the little things. As you get to know someone, pay attention to how you feel after seeing them.",
  },
  {
    glyph: "✦",
    title: "Strength",
    relationship: "Courage can mean calmly saying what hurt. If you're ready to talk, describe your own experience and make room for their response.",
    gettingToKnow: "Saying what feels comfortable to you is part of getting to know each other. A clear boundary can make the conversation simpler.",
  },
  {
    glyph: "○",
    title: "The World",
    relationship: "Take a moment to notice how far you've come together. You might want to make one small decision about the next chapter of your relationship.",
    gettingToKnow: "Share your old interests and everyday life with them as well. Someone new can find a place alongside the other parts of your life.",
  },
  {
    glyph: "♢",
    title: "Two of Cups",
    relationship: "Make space for both of you to speak. Try asking, “What would make our relationship feel better these days?”",
    gettingToKnow: "Notice how much you both contribute. If each of you asks questions and listens with interest, keep following that thread.",
  },
  {
    glyph: "❀",
    title: "Six of Cups",
    relationship: "Recall a memory you share and ask which moment still makes them smile. It might give you an idea for a simple date.",
    gettingToKnow: "A sense of familiarity can feel lovely, even early on. Stay curious and take time to get to know them in different situations.",
  },
  {
    glyph: "♕",
    title: "Knight of Cups",
    relationship: "If there's something affectionate you've left unsaid, say it simply and specifically. Mention one thing you noticed them do today.",
    gettingToKnow: "If you'd like to meet again, make a simple, clear suggestion. Give them space to answer in their own time.",
  },
  {
    glyph: "✺",
    title: "Ace of Cups",
    relationship: "If you miss a sense of novelty, change one small thing about a date. Even taking a new route on a walk can give you something to talk about.",
    gettingToKnow: "Follow a new feeling with a little curiosity. If you want a second meeting, suggest a simple, short plan.",
  },
  {
    glyph: "◐",
    title: "The High Priestess",
    relationship: "Think about something you've been holding inside for a while. Writing one sentence may help you see what you want from a calm conversation.",
    gettingToKnow: "Take a few minutes after a date to check in with yourself. When did you feel most comfortable speaking?",
  },
  {
    glyph: "♔",
    title: "King of Cups",
    relationship: "If a conversation gets difficult, pause and describe how you feel in a simple sentence. Leave time to hear the answer.",
    gettingToKnow: "Imagine being able to feel both excited and calm with someone. When have you felt free to be yourself while getting to know them?",
  },
  {
    glyph: "⚖",
    title: "Justice",
    relationship: "Think about an agreement you haven't discussed for a while. Revisiting it can make room for what both of you want today.",
    gettingToKnow: "Notice whether their words and the behavior you've seen line up. What would help you feel more at ease as the connection develops?",
  },
  {
    glyph: "⋆",
    title: "The Hermit",
    relationship: "Set aside a quiet hour to think about something you'd like to experience together again. A small memory may give you a clue.",
    gettingToKnow: "If you need time to decide, give yourself a day. Then ask what you're genuinely curious about before the next meeting.",
  },
  {
    glyph: "⟲",
    title: "Wheel of Fortune",
    relationship: "If the days have begun to feel alike, try changing one small thing about your next date. A new café can change the feel of the conversation.",
    gettingToKnow: "A small change of plans can reveal a new side of someone. Suggest something you'd enjoy doing next time you meet.",
  },
  {
    glyph: "◆",
    title: "The Chariot",
    relationship: "If several things are on your mind, choose one to discuss first. A clear request makes the next step easier to find.",
    gettingToKnow: "If you'd like to meet again, suggest a specific time. Give them room to answer and carry on with your own plans in the meantime.",
  },
  {
    glyph: "⟡",
    title: "Four of Wands",
    relationship: "Think of one small thing you achieved together this week. Give it a moment over tea or in a short note.",
    gettingToKnow: "Meeting somewhere you both feel comfortable gives you room to get to know each other. Where would it be easy to talk?",
  },
  {
    glyph: "⊙",
    title: "Seven of Pentacles",
    relationship: "Think of a small habit that has improved the relationship over time. Decide whether you want to make time for it again this week.",
    gettingToKnow: "Give the connection time and see what you learn about one another over a few meetings. What question would you still like to ask?",
  },
  {
    glyph: "♝",
    title: "Page of Cups",
    relationship: "If something reminded you of them today, share the memory or image with a kind sentence. Small details can start good conversations.",
    gettingToKnow: "Share a funny memory or a small interest from your life. It can take the conversation beyond the usual questions and answers.",
  },
  {
    glyph: "⚔",
    title: "Queen of Swords",
    relationship: "If something they said hurt you, choose a concrete example and explain how you felt. Then say what you need for the conversation to continue.",
    gettingToKnow: "When the moment is right, clearly name a boundary that matters to you. Notice how comfortable you feel in the conversation afterward.",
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
const persianNumber = new Intl.NumberFormat("en");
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
  resultMode.textContent = selectedMode === "relationship" ? "Relationship reading" : "New connection reading";
  resultTitle.textContent = reading.title;
  resultText.textContent = reading[selectedMode];
  resultIcon.textContent = reading.glyph;
  copyButton.textContent = "Copy reading";

  status.textContent = "";
  picker.hidden = true;
  result.hidden = false;
  resultTitle.focus();
  document.dispatchEvent(new CustomEvent("reading:completed", {
    detail: { title: reading.title, text: resultText.textContent, source: "Love Tarot" },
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
  return `Card ${persianNumber.format(index + 1)} of ${persianNumber.format(cardsInOrder.length)}`;
}

function setActiveCard(index, focus = false) {
  const previous = cardsInOrder[Math.max(0, activeIndex)];
  previous.classList.remove("is-active");
  previous.tabIndex = -1;
  activeIndex = index === null ? -1 : Math.max(0, Math.min(cardsInOrder.length - 1, index));
  const tabStop = cardsInOrder[Math.max(0, activeIndex)];
  tabStop.classList.toggle("is-active", activeIndex >= 0);
  tabStop.tabIndex = 0;
  const label = activeIndex < 0 ? `${persianNumber.format(cardsInOrder.length)} cards` : cardLabel(activeIndex);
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
  status.textContent = "Turning the card…";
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
      status.textContent = "Cards shuffled.";
    });
  }

  notifyEffect("shuffle", deck);
  status.textContent = positions ? "Shuffling the cards…" : "Cards shuffled.";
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
  if (wasShuffling) status.textContent = "Cards shuffled.";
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
  const text = [`Love Tarot — ${resultTitle.textContent}`, resultText.textContent].join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Copied";
    status.textContent = "Reading copied.";
  } catch {
    selectResultText();
    copyButton.textContent = "Text selected";
    status.textContent = "Use your browser menu to copy the selected text.";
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
