"use strict";

const readings = [
  {
    glyph: "♡",
    title: "عاشقان",
    relationship: "به یک خواستهٔ مشترک فکر کن. اگر هرکدام بگویید چه چیزی برایتان مهم است، پیدا کردن راهی که برای هر دو خوب باشد آسان‌تر می‌شود.",
    gettingToKnow: "کشش می‌تواند آغاز آشنایی باشد. دربارهٔ چیزی حرف بزن که واقعاً برایت مهم است و ببین گفت‌وگو چطور پیش می‌رود.",
  },
  {
    glyph: "✧",
    title: "ستاره",
    relationship: "بعد از یک روز سنگین، یک احوال‌پرسی گرم یا کمی وقت دونفره می‌تواند به هر دو یادآوری کند چرا کنار هم بودن را دوست دارید.",
    gettingToKnow: "بگذار کنجکاوی قدم بعدی را مشخص کند. یک سؤال ساده دربارهٔ چیزی که دوست دارد، فرصتی برای شناختن اوست.",
  },
  {
    glyph: "☾",
    title: "ماه",
    relationship: "وقتی چیزی مبهم می‌ماند، ذهن جای خالی را با حدس پر می‌کند. اگر موضوعی ذهنت را درگیر کرده، زمان آرامی برای پرسیدن پیدا کن.",
    gettingToKnow: "اگر از یک پیام چند برداشت داری، کمی مکث کن. در چند گفت‌وگو، تصویر روشن‌تری از طرف مقابل پیدا می‌کنی.",
  },
  {
    glyph: "☉",
    title: "خورشید",
    relationship: "شادی‌های کوچک ارزش جا باز کردن در برنامه‌تان را دارند. امروز کاری را که هر دو از آن لذت می‌برید بهانه‌ای برای با هم بودن کن.",
    gettingToKnow: "جایی را برای دیدار پیشنهاد کن که در آن احساس راحتی می‌کنی. وقتی خودت هستی، آشنایی راحت‌تر پیش می‌رود.",
  },
  {
    glyph: "◇",
    title: "اعتدال",
    relationship: "اگر ریتم شما دو نفر متفاوت است، زمانی را برای هم و زمانی را برای خودتان در نظر بگیرید. از طرف مقابل هم بپرس چه تعادلی برایش مناسب است.",
    gettingToKnow: "آشنایی می‌تواند با قدم‌های کوچک پیش برود. به خودت فرصت بده ببینی چه سرعتی برایت راحت است.",
  },
  {
    glyph: "♧",
    title: "ملکه",
    relationship: "یک کار کوچک که حال طرف مقابل را بهتر کند می‌تواند صمیمیت بیاورد. اگر خودت هم به توجه نیاز داری، خواسته‌ات را به زبان بیاور.",
    gettingToKnow: "مهر ورزیدن از توجه به جزئیات شروع می‌شود. در آشنایی تازه، به حسی که بعد از دیدار در تو می‌ماند هم توجه کن.",
  },
  {
    glyph: "✦",
    title: "قدرت",
    relationship: "گاهی شجاعت یعنی با صدای آرام بگویی چه چیزی آزارت داده. اگر برای حرف زدن آماده‌ای، از تجربهٔ خودت بگو و به پاسخ طرف مقابل هم گوش کن.",
    gettingToKnow: "گفتن اینکه چه چیزی برایت راحت است، بخشی از شناختن همدیگر است. یک مرز روشن می‌تواند گفت‌وگو را ساده‌تر کند.",
  },
  {
    glyph: "○",
    title: "جهان",
    relationship: "لحظه‌ای را به دیدن راهی که با هم آمده‌اید اختصاص بده. شاید دوست داشته باشید برای فصل بعدی رابطه یک تصمیم کوچک مشترک بگیرید.",
    gettingToKnow: "علاقه‌های قدیمی و زندگی روزمره‌ات را هم با او در میان بگذار. یک آشنایی تازه می‌تواند کنار بخش‌های دیگر زندگی‌ات جا بگیرد.",
  },
  {
    glyph: "♢",
    title: "دو جام",
    relationship: "فرصتی بساز که هر دو بتوانید حرف بزنید. پرسیدن «این روزها چه چیزی می‌تونه حال رابطه‌مون رو بهتر کنه؟» می‌تواند گفت‌وگویی را شروع کند.",
    gettingToKnow: "به دوسویه بودن گفت‌وگو توجه کن. اگر هر دو سؤال می‌پرسید و با علاقه گوش می‌دهید، همین مسیر را ادامه بده.",
  },
  {
    glyph: "❀",
    title: "شش جام",
    relationship: "یک خاطرهٔ مشترک را به یاد بیاور و از او بپرس کدام لحظه هنوز برایش شیرین است. شاید ایده‌ای برای یک قرار ساده پیدا کنید.",
    gettingToKnow: "حس آشنایی از همان دیدارهای اول می‌تواند دلنشین باشد. کنجکاو بمان و برای شناختنش در موقعیت‌های مختلف وقت بگذار.",
  },
  {
    glyph: "♕",
    title: "شوالیهٔ جام‌ها",
    relationship: "اگر حرف محبت‌آمیزی در دلت مانده، کوتاه و مشخص بگو. یک جمله دربارهٔ کاری که امروز از او دیدی می‌تواند به دلش بنشیند.",
    gettingToKnow: "اگر مایل به دیدار دوباره‌ای، یک پیشنهاد روشن و ساده بده. بعد به او فرصت بده تا با خیال راحت جوابش را بگوید.",
  },
  {
    glyph: "✺",
    title: "آس جام‌ها",
    relationship: "اگر دلت برای تازگی تنگ شده، یک قرار کوچک را عوض کن. حتی انتخاب یک مسیر تازه برای پیاده‌روی می‌تواند بهانهٔ گپ زدن باشد.",
    gettingToKnow: "احساس تازه را می‌شود با کمی کنجکاوی دنبال کرد. اگر دیدار بعدی را می‌خواهی، یک برنامهٔ ساده و کوتاه پیشنهاد کن.",
  },
  {
    glyph: "◐",
    title: "کاهنهٔ اعظم",
    relationship: "لحظه‌ای به چیزی فکر کن که مدت‌هاست در دلت نگه داشته‌ای. شاید نوشتن یک جمله کمک کند بفهمی از یک گفت‌وگوی آرام چه می‌خواهی.",
    gettingToKnow: "بعد از دیدار، چند دقیقه به حس خودت برگرد. کدام لحظه باعث شد راحت‌تر حرف بزنی؟",
  },
  {
    glyph: "♔",
    title: "شاه جام‌ها",
    relationship: "اگر گفت‌وگوی سختی پیش آمد، کمی مکث کن و از احساست با یک جملهٔ ساده بگو. برای شنیدن پاسخ هم فرصت بگذار.",
    gettingToKnow: "تصور کن بتوانی کنار کسی هم شوق داشته باشی و هم آرامش. چه لحظه‌ای در این آشنایی به تو مجال داده خودت باشی؟",
  },
  {
    glyph: "⚖",
    title: "عدالت",
    relationship: "به یک قرار مشترک فکر کن که مدتی است درباره‌اش حرف نزده‌اید. بازبینی آن می‌تواند کمک کند خواسته‌های امروزتان جایی در رابطه داشته باشند.",
    gettingToKnow: "به هماهنگی حرف‌ها و رفتارهایی که خودت دیده‌ای توجه کن. چه نشانه‌ای به تو کمک می‌کند با آرامش بیشتری آشنایی را ادامه بدهی؟",
  },
  {
    glyph: "⋆",
    title: "عزلت‌نشین",
    relationship: "یک ساعت آرام برای خودت کنار بگذار و به چیزی فکر کن که دلت می‌خواهد دوباره با هم تجربه کنید. شاید خاطره‌ای کوچک سرنخی به تو بدهد.",
    gettingToKnow: "اگر برای تصمیم گرفتن به زمان احتیاج داری، یک روز به خودت فرصت بده. بعد ببین برای دیدار بعدی واقعاً چه چیزی کنجکاوت می‌کند.",
  },
  {
    glyph: "⟲",
    title: "چرخ اقبال",
    relationship: "اگر روزهایتان شبیه هم شده، برای قرار بعدی یک تغییر کوچک امتحان کنید. حتی یک کافهٔ تازه می‌تواند حال گفت‌وگو را عوض کند.",
    gettingToKnow: "گاهی یک تغییر ساده در برنامه فرصت می‌دهد کسی را از زاویه‌ای تازه ببینی. برای دیدار بعدی کاری پیشنهاد بده که از انجامش لذت می‌بری.",
  },
  {
    glyph: "◆",
    title: "ارابه",
    relationship: "اگر چند موضوع هم‌زمان ذهنت را مشغول کرده، یکی را برای حرف زدن انتخاب کن. با یک خواستهٔ روشن، پیدا کردن قدم بعدی راحت‌تر می‌شود.",
    gettingToKnow: "اگر به دیدار دوباره علاقه داری، یک زمان مشخص پیشنهاد بده. برای جواب دادن به طرف مقابل فرصت بده و برنامهٔ خودت را هم پیش ببر.",
  },
  {
    glyph: "⟡",
    title: "چهار چوب‌دست",
    relationship: "به چیزی کوچک فکر کن که این هفته با کمک هم انجام دادید. شاید دل‌تان بخواهد با یک چای دونفره یا یک یادداشت کوتاه برایش وقت بگذارید.",
    gettingToKnow: "یک دیدار ساده در جایی که هر دو راحتید می‌تواند مجال بیشتری برای آشنا شدن بدهد. کجا می‌شود با خیال راحت گپ زد؟",
  },
  {
    glyph: "⊙",
    title: "هفت سکه",
    relationship: "به عادت کوچکی فکر کن که به مرور حال رابطه را بهتر کرده است. ببین می‌خواهی این هفته هم برای همان عادت وقت بگذاری.",
    gettingToKnow: "برای آشنایی فرصت بگذار و ببین در چند دیدار چه چیزهایی دربارهٔ هم یاد می‌گیرید. چه موضوعی هنوز برایت جای پرسیدن دارد؟",
  },
  {
    glyph: "♝",
    title: "پیام‌آور جام‌ها",
    relationship: "اگر چیزی امروز تو را یاد او انداخت، همان خاطره یا تصویر را با یک جملهٔ مهربانانه برایش بفرست. جزئیات کوچک می‌توانند بهانهٔ خوبی برای گپ زدن باشند.",
    gettingToKnow: "یک خاطرهٔ بامزه یا علاقهٔ کوچک از زندگی‌ات تعریف کن. همین موضوع ساده می‌تواند گفت‌وگو را از سؤال‌وجواب‌های همیشگی بیرون بیاورد.",
  },
  {
    glyph: "⚔",
    title: "ملکهٔ شمشیرها",
    relationship: "اگر از حرفی دلگیر شده‌ای، یک مثال مشخص انتخاب کن و بگو چه حسی داشتی. بعد دربارهٔ چیزی که برای ادامهٔ گفت‌وگو لازم داری حرف بزن.",
    gettingToKnow: "یکی از حد و مرزهایی را که برایت مهم است در زمان مناسب روشن بگو. ببین بعد از طرح آن چقدر در گفت‌وگو احساس راحتی می‌کنی.",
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
const persianNumber = new Intl.NumberFormat("fa");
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
  resultMode.textContent = selectedMode === "relationship" ? "فالِ رابطه" : "فالِ آشنایی";
  resultTitle.textContent = reading.title;
  resultText.textContent = reading[selectedMode];
  resultIcon.textContent = reading.glyph;
  copyButton.textContent = "کپی نتیجه";

  status.textContent = "";
  picker.hidden = true;
  result.hidden = false;
  resultTitle.focus();
  document.dispatchEvent(new CustomEvent("reading:completed", {
    detail: { title: reading.title, text: resultText.textContent, source: "فال عشق" },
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
  return `کارت ${persianNumber.format(index + 1)} از ${persianNumber.format(cardsInOrder.length)}`;
}

function setActiveCard(index, focus = false) {
  const previous = cardsInOrder[Math.max(0, activeIndex)];
  previous.classList.remove("is-active");
  previous.tabIndex = -1;
  activeIndex = index === null ? -1 : Math.max(0, Math.min(cardsInOrder.length - 1, index));
  const tabStop = cardsInOrder[Math.max(0, activeIndex)];
  tabStop.classList.toggle("is-active", activeIndex >= 0);
  tabStop.tabIndex = 0;
  const label = activeIndex < 0 ? `${persianNumber.format(cardsInOrder.length)} کارت` : cardLabel(activeIndex);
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
  status.textContent = "کارت در حال رو شدن است.";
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
      status.textContent = "کارت‌ها بُر خوردند.";
    });
  }

  notifyEffect("shuffle", deck);
  status.textContent = positions ? "کارت‌ها در حال بُر خوردن‌اند." : "کارت‌ها بُر خوردند.";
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
  if (wasShuffling) status.textContent = "کارت‌ها بُر خوردند.";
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
  const text = ["فال عشق — " + resultTitle.textContent, resultText.textContent].join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "کپی شد";
    status.textContent = "تعبیر کارت کپی شد.";
  } catch {
    selectResultText();
    copyButton.textContent = "متن انتخاب شد";
    status.textContent = "برای کپی کردن، متن انتخاب‌شده را از منوی مرورگر کپی کن.";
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
