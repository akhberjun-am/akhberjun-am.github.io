"use strict";

const readings = [
  {
    glyph: "♡",
    title: "Սիրահարները",
    relationship: "Մտածիր ընդհանուր մի ցանկության մասին։ Եթե երկուսդ էլ ասեք, թե ինչն է ձեզ համար կարևոր, ավելի հեշտ կլինի գտնել երկուսիդ հարմար ճանապարհը։",
    gettingToKnow: "Համակրանքը կարող է ծանոթության սկիզբ լինել։ Խոսիր մի բանի մասին, որն իսկապես կարևոր է քեզ համար, և տես՝ ինչպես կընթանա զրույցը։",
  },
  {
    glyph: "✧",
    title: "Աստղը",
    relationship: "Ծանր օրվանից հետո ջերմ հարցը կամ միասին անցկացրած կարճ պահը կարող են հիշեցնել, թե ինչու է ձեզ հաճելի միասին լինել։",
    gettingToKnow: "Թող հետաքրքրասիրությունը հուշի հաջորդ քայլը։ Պարզ հարցը մի բանի մասին, որը նա սիրում է, ծանոթանալու հնարավորություն է։",
  },
  {
    glyph: "☾",
    title: "Լուսինը",
    relationship: "Երբ ինչ-որ բան անորոշ է, միտքը դատարկ տեղը լրացնում է ենթադրություններով։ Եթե մի հարց քեզ չի թողնում հանգիստ, խաղաղ պահ գտիր ու հարցրու։",
    gettingToKnow: "Եթե հաղորդագրությունը տարբեր կերպ ես հասկանում, մի փոքր դադար առ։ Մի քանի զրույցից հետո դիմացինի մասին ավելի հստակ պատկերացում կունենաս։",
  },
  {
    glyph: "☉",
    title: "Արևը",
    relationship: "Փոքր ուրախությունների համար տեղ բացեք ձեր ծրագրում։ Այսօր միասին արեք մի բան, որ երկուսիդ էլ դուր է գալիս։",
    gettingToKnow: "Առաջարկիր հանդիպել մի տեղ, որտեղ քեզ ազատ ես զգում։ Երբ կարող ես ինքդ քեզ պես լինել, ծանոթությունն ավելի հեշտ է ընթանում։",
  },
  {
    glyph: "◇",
    title: "Չափավորությունը",
    relationship: "Եթե տարբեր ռիթմեր ունեք, ժամանակ թողեք թե՛ միմյանց, թե՛ ձեզ համար։ Հարցրու նաև, թե ինչ հավասարակշռություն է հարմար դիմացինին։",
    gettingToKnow: "Ծանոթությունը կարող է փոքր քայլերով առաջ գնալ։ Ժամանակ տուր քեզ՝ հասկանալու քո հարմար տեմպը։",
  },
  {
    glyph: "♧",
    title: "Կայսրուհին",
    relationship: "Փոքր մի գործ, որը լավացնում է դիմացինի տրամադրությունը, կարող է մտերմություն բերել։ Եթե քեզ էլ է ուշադրություն պետք, ասա դրա մասին։",
    gettingToKnow: "Ջերմությունը սկսվում է մանրուքները նկատելուց։ Նոր ծանոթության մեջ ուշադրություն դարձրու նաև այն զգացողությանը, որ մնում է հանդիպումից հետո։",
  },
  {
    glyph: "✦",
    title: "Ուժը",
    relationship: "Երբեմն համարձակությունը քեզ վիրավորած բանի մասին հանգիստ խոսելն է։ Եթե պատրաստ ես խոսելու, պատմիր քո փորձից և լսիր դիմացինի պատասխանը։",
    gettingToKnow: "Ասելը, թե ինչն է քեզ հարմար, միմյանց ճանաչելու մասն է։ Մի հստակ սահմանը կարող է հեշտացնել զրույցը։",
  },
  {
    glyph: "○",
    title: "Աշխարհը",
    relationship: "Մի պահ հետ նայեք միասին անցած ճանապարհին։ Գուցե ուզենաք հարաբերության հաջորդ փուլի համար մի փոքր ընդհանուր որոշում կայացնել։",
    gettingToKnow: "Կիսվիր նաև հին հետաքրքրություններով ու առօրյայով։ Նոր ծանոթությունը կարող է տեղ գտնել կյանքիդ մյուս մասերի կողքին։",
  },
  {
    glyph: "♢",
    title: "Գավաթների երկուսը",
    relationship: "Ժամանակ գտեք, երբ երկուսդ էլ կարող եք խոսել։ «Ի՞նչը կօգնի, որ հիմա մեր հարաբերության մեջ ավելի լավ զգանք» հարցը կարող է զրույց սկսել։",
    gettingToKnow: "Նկատիր՝ զրույցը երկկողմանի՞ է։ Եթե երկուսդ էլ հարցնում ու հետաքրքրությամբ լսում եք, շարունակիր նույն ձևով։",
  },
  {
    glyph: "❀",
    title: "Գավաթների վեցը",
    relationship: "Հիշիր մի ընդհանուր հիշողություն և հարցրու՝ ո՞ր պահն է նրա համար դեռ քաղցր։ Գուցե դրա մեջ պարզ հանդիպման միտք գտնեք։",
    gettingToKnow: "Սկզբից ծանոթության զգացողությունը կարող է հաճելի լինել։ Պահիր հետաքրքրությունդ և ժամանակ տուր քեզ՝ տեսնելու դիմացինին տարբեր իրավիճակներում։",
  },
  {
    glyph: "♕",
    title: "Գավաթների ասպետը",
    relationship: "Եթե ջերմ մի խոսք պահել ես սրտում, ասա կարճ ու կոնկրետ։ Այսօր նկատած նրա գործի մասին մի նախադասությունը կարող է ուրախացնել։",
    gettingToKnow: "Եթե ուզում ես կրկին հանդիպել, պարզ առաջարկ արա։ Այնուհետև ժամանակ տուր դիմացինին հանգիստ պատասխանելու։",
  },
  {
    glyph: "✺",
    title: "Գավաթների տուզը",
    relationship: "Եթե նորության պակաս ես զգում, փոխեք փոքրիկ հանդիպման ծրագիրը։ Նույնիսկ զբոսանքի նոր ուղին կարող է զրուցելու առիթ լինել։",
    gettingToKnow: "Նոր զգացմունքին կարող ես մոտենալ հետաքրքրությամբ։ Եթե նորից ես ուզում հանդիպել, առաջարկիր մի պարզ ու կարճ ծրագիր։",
  },
  {
    glyph: "◐",
    title: "Գերագույն քրմուհին",
    relationship: "Մի պահ մտածիր այն մասին, ինչ երկար ժամանակ պահել ես սրտում։ Մեկ նախադասություն գրելը կարող է օգնել հասկանալ, թե ինչ ես ակնկալում հանգիստ զրույցից։",
    gettingToKnow: "Հանդիպումից հետո մի քանի րոպե ուշադրություն դարձրու զգացողությանդ։ Ո՞ր պահին ավելի ազատ խոսեցիր։",
  },
  {
    glyph: "♔",
    title: "Գավաթների արքան",
    relationship: "Եթե դժվար զրույց սկսվի, մի պահ դադար առ ու պարզ նախադասությամբ ասա ինչ ես զգում։ Պատասխանը լսելու համար էլ ժամանակ թող։",
    gettingToKnow: "Պատկերացրու՝ մեկի կողքին և՛ ոգևորված, և՛ հանգիստ ես։ Այս ծանոթության ո՞ր պահը քեզ հնարավորություն տվեց ինքդ քեզ պես լինել։",
  },
  {
    glyph: "⚖",
    title: "Արդարությունը",
    relationship: "Մտածիր ընդհանուր մի պայմանավորվածության մասին, որը վաղուց չեք քննարկել։ Այն վերանայելը թույլ կտա, որ այսօրվա երկուսիդ ցանկություններն արտահայտվեն հարաբերության մեջ։",
    gettingToKnow: "Նկատիր, թե որքան են խոսքերը համընկնում քո տեսած վարքի հետ։ Ո՞ր նշանը կօգնի ավելի հանգիստ շարունակել ծանոթությունը։",
  },
  {
    glyph: "⋆",
    title: "Ճգնավորը",
    relationship: "Քեզ համար մի հանգիստ ժամ հատկացրու և մտածիր, թե ինչ կուզեիր կրկին միասին անել։ Գուցե մի փոքրիկ հիշողություն հուշի դրա մասին։",
    gettingToKnow: "Եթե որոշելու համար ժամանակ է պետք, մի օր տուր քեզ։ Հետո մտածիր, թե հաջորդ հանդիպմանն իսկապես ի՞նչն է քեզ հետաքրքրում։",
  },
  {
    glyph: "⟲",
    title: "Բախտի անիվը",
    relationship: "Եթե օրերդ իրար են նմանվել, հաջորդ հանդիպմանը փոքր փոփոխություն արեք։ Նույնիսկ ուրիշ սրճարանը կարող է փոխել զրույցի տրամադրությունը։",
    gettingToKnow: "Ծրագրի պարզ փոփոխությունը երբեմն թույլ է տալիս մարդուն ուրիշ կողմից տեսնել։ Հաջորդ հանդիպման համար առաջարկիր մի բան, որն ինքդ հաճույքով ես անում։",
  },
  {
    glyph: "◆",
    title: "Մարտակառքը",
    relationship: "Եթե մի քանի թեմա միաժամանակ մտահոգում են, ընտրիր մեկը՝ քննարկելու համար։ Հստակ ցանկության դեպքում հաջորդ քայլը գտնելն ավելի հեշտ է։",
    gettingToKnow: "Եթե ուզում ես կրկին հանդիպել, կոնկրետ ժամ առաջարկիր։ Դիմացինին պատասխանելու ժամանակ տուր և շարունակիր քո գործերը։",
  },
  {
    glyph: "⟡",
    title: "Գավազանների չորսը",
    relationship: "Մտածիր մի փոքր բանի մասին, որն այս շաբաթ միասին արեցիք։ Գուցե ուզենաք դա հիշել մեկ բաժակ թեյի շուրջ կամ կարճ գրությամբ։",
    gettingToKnow: "Պարզ հանդիպումը մի վայրում, որտեղ երկուսդ էլ հանգիստ եք, ավելի շատ շփվելու տեղ է տալիս։ Որտե՞ղ կարելի է անկաշկանդ զրուցել։",
  },
  {
    glyph: "⊙",
    title: "Մետաղադրամների յոթը",
    relationship: "Մտածիր մի սովորության մասին, որը ժամանակի ընթացքում ավելի լավացրեց հարաբերությունը։ Տես՝ այս շաբաթ էլ ուզո՞ւմ ես ժամանակ հատկացնել դրան։",
    gettingToKnow: "Ժամանակ տուր ծանոթությանը և մի քանի հանդիպման ընթացքում տես, թե ինչ եք իմանում միմյանց մասին։ Ի՞նչ կուզեիր դեռ հարցնել։",
  },
  {
    glyph: "♝",
    title: "Գավաթների պատանեկը",
    relationship: "Եթե այսօր ինչ-որ բան հիշեցրեց նրա մասին, ուղարկիր այդ հիշողությունը կամ պատկերը ջերմ մի նախադասությամբ։ Փոքր մանրուքը կարող է զրույցի լավ առիթ լինել։",
    gettingToKnow: "Պատմիր զվարճալի հիշողություն կամ փոքր հետաքրքրություն քո կյանքից։ Այդ պարզ թեման կարող է զրույցը դուրս բերել սովորական հարցուպատասխանից։",
  },
  {
    glyph: "⚔",
    title: "Սրերի թագուհին",
    relationship: "Եթե որևէ խոսքից նեղվել ես, կոնկրետ օրինակ ընտրիր և ասա՝ ինչ զգացիր։ Այնուհետև բացատրիր, թե ինչ է քեզ պետք՝ զրույցը շարունակելու համար։",
    gettingToKnow: "Հարմար պահին հստակ ասա քեզ համար կարևոր սահմաններից մեկը։ Հետո նկատիր, թե որքան ազատ ես քեզ զգում զրույցում։",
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
const persianNumber = new Intl.NumberFormat("hy");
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
  resultMode.textContent = selectedMode === "relationship" ? "Հարաբերության ընթերցում" : "Ծանոթության ընթերցում";
  resultTitle.textContent = reading.title;
  resultText.textContent = reading[selectedMode];
  resultIcon.textContent = reading.glyph;
  copyButton.textContent = "Պատճենել արդյունքը";

  status.textContent = "";
  picker.hidden = true;
  result.hidden = false;
  resultTitle.focus();
  document.dispatchEvent(new CustomEvent("reading:completed", {
    detail: { title: reading.title, text: resultText.textContent, source: "Սիրո Տարո" },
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
  return `Քարտ ${persianNumber.format(index + 1)} / ${persianNumber.format(cardsInOrder.length)}`;
}

function setActiveCard(index, focus = false) {
  const previous = cardsInOrder[Math.max(0, activeIndex)];
  previous.classList.remove("is-active");
  previous.tabIndex = -1;
  activeIndex = index === null ? -1 : Math.max(0, Math.min(cardsInOrder.length - 1, index));
  const tabStop = cardsInOrder[Math.max(0, activeIndex)];
  tabStop.classList.toggle("is-active", activeIndex >= 0);
  tabStop.tabIndex = 0;
  const label = activeIndex < 0 ? `${persianNumber.format(cardsInOrder.length)} քարտ` : cardLabel(activeIndex);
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
  status.textContent = "Քարտը բացվում է։";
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
      status.textContent = "Քարտերը խառնվեցին։";
    });
  }

  notifyEffect("shuffle", deck);
  status.textContent = positions ? "Քարտերը խառնվում են։" : "Քարտերը խառնվեցին։";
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
  if (wasShuffling) status.textContent = "Քարտերը խառնվեցին։";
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
  const text = [`Սիրո Տարո — ${resultTitle.textContent}`, resultText.textContent].join("\n\n");
  try {
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "Պատճենվեց";
    status.textContent = "Քարտի մեկնաբանությունը պատճենվեց։";
  } catch {
    selectResultText();
    copyButton.textContent = "Տեքստն ընտրվեց";
    status.textContent = "Տեքստը պատճենելու համար օգտվիր բրաուզերի ընտրացանկից։";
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
