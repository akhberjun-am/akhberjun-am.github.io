const majorArcana = [
  ["The Fool", "✧", "maybe", "A fresh start can open a path. Before taking the first step, notice what you still don't know about the road ahead."],
  ["The Magician", "✶", "yes", "Before looking for a new way forward, gather the tools you already have."],
  ["The High Priestess", "☽", "maybe", "A little quiet can help you tell intuition from guesswork. Rushing toward an answer can hide part of the picture."],
  ["The Empress", "❀", "yes", "What needs steady care grows with small acts of attention over time."],
  ["The Emperor", "♜", "maybe", "Give your next step a clear structure. Set out everyone's responsibilities and boundaries from the start."],
  ["The Hierophant", "♧", "maybe", "A conversation with someone who knows this path may give you a fresh perspective. Choose the approach that fits your values."],
  ["The Lovers", "♡", "yes", "Consider both desires side by side. Which choice best honors the values you want to keep?"],
  ["The Chariot", "♘", "yes", "Progress comes more easily when you know where you're going and direct your energy toward one goal."],
  ["Strength", "✦", "yes", "In a tense situation, patience and kindness can help you say something difficult."],
  ["The Hermit", "✷", "maybe", "Step away from the noise to see which part of the decision you want to make on your own terms."],
  ["Wheel of Fortune", "◉", "maybe", "Some of the circumstances are changing. Leave room in your plan to change course."],
  ["Justice", "♢", "maybe", "Look closely at the details and make each person's responsibility clear. A fair choice starts there."],
  ["The Hanged Man", "⟡", "no", "If repeating the same move hasn't helped, pause and look at the situation from another position."],
  ["Death", "☾", "no", "Accepting the end of a habit or phase can make room for something new."],
  ["Temperance", "◇", "yes", "Blend two approaches at a pace you can sustain. A small change gives you room to experiment."],
  ["The Devil", "⚑", "no", "Name the temptation that keeps drawing you into the same choices. Seeing it clearly can reveal alternatives."],
  ["The Tower", "ϟ", "no", "If part of the plan has fallen apart, find what still works and build your next decision on that foundation."],
  ["The Star", "✧", "yes", "When you're tired, a hopeful outlook and one small step can make your direction clearer."],
  ["The Moon", "☽", "maybe", "Move gently through uncertainty. Separate what you know from what you imagine."],
  ["The Sun", "☉", "yes", "Notice what feels clear and simple. A small joy today can give you energy for what comes next."],
  ["Judgement", "☼", "yes", "Take one clear lesson from the past. What new response can you put into practice today?"],
  ["The World", "○", "yes", "Give a nearly finished task a proper ending before you begin a new chapter."],
];

const ranks = ["Ace","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten","Page","Knight","Queen","King"];

const minorSuits = [
  {
    id: "cups",
    name: "Cups",
    symbol: "♡",
    meanings: [
      "Give a new feeling a chance. See how it shows up in a few different situations.",
      "Notice a relationship in which both people listen, ask questions and follow through.",
      "Share good news with someone who enjoys seeing you happy. Joy shared has a value of its own.",
      "If every option feels much the same, find what genuinely holds your attention.",
      "Give a loss the time it deserves. When you're ready, see what support is still available.",
      "A warm memory might help you recognize something you need today.",
      "Choose one appealing idea and turn it into something you can actually try.",
      "If a path no longer teaches you anything, consider a different direction and what it would take to change course.",
      "Celebrate a personal wish fulfilled and decide what you want to carry forward from this moment.",
      "Think about the small conversations and habits that build a sense of belonging.",
      "A sincere question or a short note can open a conversation about feelings.",
      "Show affection through a simple invitation and give the other person room to choose.",
      "Listen carefully to feelings and notice the needs that haven't been put into words.",
      "When the room needs calm, listen with empathy and take a moment before you respond.",
    ],
  },
  {
    id: "wands",
    name: "Wands",
    symbol: "✴",
    meanings: [
      "Take the spark of an idea seriously. Make a small version of it today.",
      "Write down the time and resources each path requires. A concrete comparison makes the plan clearer.",
      "Look further ahead and make realistic time for whatever is still on its way.",
      "Gather to mark the end of a phase and remember what each person contributed.",
      "Different views can reveal more choices. Agree on the shared goal before defending a position.",
      "Give yourself credit for the progress you've earned and name the step that remains.",
      "Be clear about why you've chosen a boundary. You can leave some arguments unanswered.",
      "If several updates come in at once, decide which to answer first based on timing and importance.",
      "Account for fatigue when you plan. A little rest may help you protect what you've built.",
      "Lighten your list of responsibilities by handing back something that belongs to someone else.",
      "Channel your enthusiasm for learning into a short experiment. See what remains of the original idea.",
      "You have energy to move quickly. Leave yourself a way back so the experiment stays low-cost.",
      "Share your idea warmly and let others find their own way into it.",
      "Share the broader vision and give each person a responsibility with clear limits.",
    ],
  },
  {
    id: "swords",
    name: "Swords",
    symbol: "†",
    meanings: [
      "Say one precise thing about the main issue. Clarity can ease some of the tension.",
      "If you're undecided, identify which information would actually change the outcome.",
      "Find words for the hurt that are clear and faithful to your experience.",
      "Take a break from the decision. A rested mind can see what fatigue hides.",
      "Before continuing the argument, ask what winning it might cost the relationship.",
      "Take small steps away from a draining environment and decide what you need to take with you.",
      "Before acting in secret, look for a way to keep both your freedom and the other person's trust.",
      "Separate outside constraints from inner fears. Look for the small choice you still control.",
      "Put the worry into words and name one small action you can take.",
      "When the old path is over, save your energy for rebuilding and taking the next step.",
      "Ask where the news came from. New information rarely calls for an immediate conclusion.",
      "Being direct can help. Ask a question before reacting so the conversation stays open.",
      "Be clear enough to be understood and leave enough room to hear the answer.",
      "Before a complex decision, define your criteria and apply them to everyone equally.",
    ],
  },
  {
    id: "pentacles",
    name: "Pentacles",
    symbol: "◈",
    meanings: [
      "A small, practical opportunity is here. Identify the cost of trying it and the first result you could see.",
      "If you're juggling two jobs, give each one a clear turn and a dedicated time.",
      "Make use of your colleagues' strengths. A clear division of work makes the task easier.",
      "Security matters. Look for room to be flexible while still feeling supported.",
      "When time or resources are tight, identify one concrete source of help or collaboration.",
      "Set expectations and agree when to check in when giving or receiving help.",
      "Measure progress by what you can see and set a date to decide whether to continue.",
      "Practicing one small skill at a regular time builds more lasting results than jumping between tasks.",
      "Put a hard-earned achievement to use and notice which habit helped you build it.",
      "Make the resources and knowledge you've gathered available to the next group or generation.",
      "Start a new direction with simple practice and measure progress by what you've actually done.",
      "Ordinary work, done steadily, can support bigger things. Set aside time for the next round.",
      "Practical care means paying attention to everyday things like time, energy and shared space.",
      "Build stability with a plan you can keep up. Take care of the resources entrusted to you.",
    ],
  },
];

export const cards = [
  ...majorArcana.map(([name, symbol, answer, meaning]) => ({ name, meaning, symbol, group: "major", answer })),
  ...minorSuits.flatMap(({ id, name, symbol, meanings }) => ranks.map((rank, index) => ({
    name: rank + " of " + name,
    meaning: meanings[index],
    symbol,
    group: id,
  }))),
];

export function shuffledCards(pool = cards) {
  const order = [...pool];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
  }
  return order;
}
