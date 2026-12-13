import type { WeaknessTag } from "./types";

/**
 * "Learn" deck: short tip cards to study without answering a question.
 * Front = a situation or a weaker phrasing; back = the better move, why, and an example.
 * `tags` link a card to the coach's weakness taxonomy so the cards you need most come first.
 */
export type TipCategory = "frameworks" | "concise" | "phrases" | "pitfalls" | "delivery";

export interface Tip {
  id: string;
  category: TipCategory;
  front: string;
  back: string;
  why: string;
  example?: string;
  tags: WeaknessTag[];
}

export const TIP_CATEGORIES: Record<TipCategory, { name: string; blurb: string }> = {
  frameworks: { name: "Think clearly", blurb: "Structures that put your point first." },
  concise: { name: "Say it shorter", blurb: "Wordy phrases and their sharp versions." },
  phrases: { name: "Executive phrases", blurb: "What to say in meetings, negotiations and Q&A." },
  pitfalls: { name: "Japanese-English pitfalls", blurb: "Habits that sound unclear or unconfident in English." },
  delivery: { name: "Natural delivery", blurb: "Stress, pausing and rhythm." },
};

export const TIPS: Tip[] = [
  // ---- Think clearly: frameworks ----
  {
    id: "fw-prep", category: "frameworks",
    front: "Your VP asks: “Should we enter Vietnam this year?” What structure do you use, and how do you open?",
    back: "PREP — Point, Reason, Example, Point. Open with the answer itself.",
    why: "Executives decide in the first 10 seconds whether to keep listening. Leading with background makes them wait for the point.",
    example: "“I recommend we wait until next year. The main reason is partner readiness — our local acquirer can't support QR until Q3. So: wait a year, and prepare now.”",
    tags: ["buried_lead", "no_clear_point", "weak_conclusion"],
  },
  {
    id: "fw-scqa", category: "frameworks",
    front: "You need to explain a problem the audience doesn't know about yet. Which structure?",
    back: "SCQA — Situation, Complication, Question, Answer.",
    why: "It builds just enough context for the answer to make sense, then delivers it. Keep S and C to one sentence each.",
    example: "“We lead in card payments (S). But QR is growing three times faster (C). So how do we stay relevant (Q)? We partner with the top two QR wallets (A).”",
    tags: ["buried_lead", "rambling"],
  },
  {
    id: "fw-pyramid", category: "frameworks",
    front: "You have five supporting points. How do you present them without losing the room?",
    back: "Pyramid Principle — one main message on top, then group the support into 2–3 themes.",
    why: "Listeners remember three things, not five. Grouping shows you've done the thinking for them.",
    example: "“We should launch in April. Three reasons: the market is ready, our tech is ready, and our partner is ready.”",
    tags: ["rambling", "missing_reasons"],
  },
  {
    id: "fw-par", category: "frameworks",
    front: "Something went wrong and you're asked what to do. Which structure?",
    back: "Problem → Analysis → Recommendation.",
    why: "It separates facts from your judgment, then ends on the action people need.",
    example: "“Churn rose 15% (problem). Most of it is small merchants leaving after fee changes (analysis). I recommend a 6-month fee freeze for them (recommendation).”",
    tags: ["no_clear_point", "weak_conclusion"],
  },
  {
    id: "fw-cei", category: "frameworks",
    front: "You want to make an argument persuasive, not just correct. Which structure?",
    back: "Claim → Evidence → Implication.",
    why: "Evidence without an implication leaves the listener asking “so what?”. Always say what it means for them.",
    example: "“Our partners trust us (claim). Renewal rate is 94% (evidence). That means we can raise prices without losing them (implication).”",
    tags: ["missing_reasons", "missing_example"],
  },
  {
    id: "fw-two-reasons", category: "frameworks",
    front: "You have many reasons in your head and start listing them as they come. What's the fix?",
    back: "Say the number first: “There are two reasons.” Then give exactly two.",
    why: "Announcing the count forces you to choose your best reasons, and tells the listener when you'll finish.",
    example: "“There are two reasons. First, cost. Second, speed.”",
    tags: ["missing_reasons", "rambling"],
  },
  {
    id: "fw-example", category: "frameworks",
    front: "Your answer sounds abstract: “Customers find it inconvenient.” How do you make it land?",
    back: "Add one concrete example: a number, a name, or a moment.",
    why: "Specifics make you credible and memorable. One good example beats three general claims.",
    example: "“For example, a café in Osaka needs five different terminals at the counter.”",
    tags: ["missing_example", "vague_wording"],
  },
  {
    id: "fw-close", category: "frameworks",
    front: "Your answer fades out: “…so, yeah, that's it, I think.” How should you finish?",
    back: "Close by restating your point in one short sentence. Then stop.",
    why: "The last sentence is what people remember. A clean stop signals confidence.",
    example: "“So my recommendation stands: launch in April.”",
    tags: ["weak_conclusion"],
  },

  // ---- Say it shorter ----
  {
    id: "cc-recommend", category: "concise",
    front: "“I think that maybe one of the things we should consider is potentially changing our partnership approach.”",
    back: "“I recommend revisiting our partnership strategy.”",
    why: "Five hedges (think, maybe, one of the things, consider, potentially) hide the recommendation. Lead with the verb.",
    tags: ["hedging", "verbose"],
  },
  {
    id: "cc-due-to", category: "concise",
    front: "“Due to the fact that the budget was reduced…”",
    back: "“Because the budget was cut…”",
    why: "“Due to the fact that” is four words for “because”.",
    tags: ["verbose"],
  },
  {
    id: "cc-at-this-point", category: "concise",
    front: "“At this point in time, we are not in a position to make a decision.”",
    back: "“We can't decide yet.”",
    why: "Same meaning in four words. Short sentences sound more certain.",
    tags: ["verbose", "hedging"],
  },
  {
    id: "cc-important-to-note", category: "concise",
    front: "“It is important to note that the deadline is Friday.”",
    back: "“The deadline is Friday.”",
    why: "If it's important, just say it. Stress “Friday” with your voice instead.",
    tags: ["verbose"],
  },
  {
    id: "cc-make-a-decision", category: "concise",
    front: "“We will make a decision regarding the pricing.”",
    back: "“We'll decide the pricing.”",
    why: "Turn noun phrases (make a decision, conduct a review) back into verbs (decide, review).",
    tags: ["verbose", "vague_wording"],
  },
  {
    id: "cc-in-order-to", category: "concise",
    front: "“In order to improve our margins, we need to…”",
    back: "“To improve margins, we need to…”",
    why: "“In order to” almost always works as just “to”.",
    tags: ["verbose"],
  },
  {
    id: "cc-thing", category: "concise",
    front: "“There are a lot of things happening with stuff like QR and cards.”",
    back: "“QR and card payments are both changing fast.”",
    why: "“Things” and “stuff” make the listener do the work. Name the actual thing.",
    tags: ["vague_wording"],
  },
  {
    id: "cc-very", category: "concise",
    front: "“This is a very, very important partner for us.”",
    back: "“This is our most strategic partner.” (or: “This partner brings 30% of our revenue.”)",
    why: "A precise word or a number is stronger than “very”.",
    tags: ["vague_wording"],
  },
  {
    id: "cc-15-seconds", category: "concise",
    front: "Someone says: “Give me the 15-second version.” What do you say?",
    back: "Only the point and the one reason that matters most.",
    why: "Practise every idea at three lengths: 60 seconds, 30 seconds, 15 seconds. The 15-second version is your headline.",
    example: "“Partner with the top QR wallet — it's the fastest way to reach small merchants.”",
    tags: ["verbose", "buried_lead"],
  },

  // ---- Executive phrases ----
  {
    id: "ph-short-answer", category: "phrases",
    front: "You're asked a hard question and need a moment to think. What do you say instead of “Umm…”?",
    back: "“The short answer is…” — then give it.",
    why: "It buys a second, signals a clear answer is coming, and forces you to lead with the point.",
    example: "“The short answer is yes — with one condition.”",
    tags: ["long_pauses", "filler_words", "buried_lead"],
  },
  {
    id: "ph-good-question", category: "phrases",
    front: "You need a few seconds to think before answering. A natural bridge?",
    back: "“Let me think about that for a second.” — then pause silently.",
    why: "A short silent pause sounds thoughtful. Filling it with “um” sounds unsure.",
    tags: ["long_pauses", "filler_words"],
  },
  {
    id: "ph-disagree", category: "phrases",
    front: "You disagree with a senior colleague in a meeting. How do you say it politely but clearly?",
    back: "“I see it differently. Here's why…”",
    why: "It's direct about the disagreement and immediately moves to reasons, so it feels professional, not personal.",
    example: "“I see it differently. Our data shows small merchants care more about fees than features.”",
    tags: ["hedging"],
  },
  {
    id: "ph-objection", category: "phrases",
    front: "Your CFO says: “This is too risky.” How do you respond?",
    back: "Acknowledge → reframe → mitigate: “That's a fair concern. Here's how we'd limit the risk…”",
    why: "Agreeing that the concern is valid lowers defensiveness; then you show you've already thought about it.",
    example: "“That's a fair concern. We'd start with a three-month pilot capped at ¥20 million.”",
    tags: ["hedging", "missing_reasons"],
  },
  {
    id: "ph-ask-decision", category: "phrases",
    front: "You're presenting to executives. How do you make sure the meeting ends with a decision?",
    back: "Say it at the start: “What I need from you today is a decision on X.”",
    why: "Executives listen differently when they know what you're asking for.",
    tags: ["buried_lead", "no_clear_point"],
  },
  {
    id: "ph-interrupt", category: "phrases",
    front: "The discussion is moving on and you haven't spoken. How do you get in?",
    back: "“Can I add one point here?”",
    why: "It's polite, short, and promises brevity — people let you in.",
    tags: ["long_pauses"],
  },
  {
    id: "ph-clarify", category: "phrases",
    front: "You're not sure you understood a long question. What do you say?",
    back: "“Just to make sure I understand — you're asking whether…?”",
    why: "Paraphrasing shows you listened, buys time, and avoids answering the wrong question.",
    tags: ["long_pauses"],
  },
  {
    id: "ph-sum-up", category: "phrases",
    front: "You've been talking for a while. How do you land it?",
    back: "“So, to sum up: …” — one sentence.",
    why: "It signals the end and gives people the one line to remember.",
    tags: ["weak_conclusion", "rambling"],
  },
  {
    id: "ph-redirect", category: "phrases",
    front: "The meeting drifts into details. How do you bring it back?",
    back: "“That's important — can we take it offline and come back to the decision?”",
    why: "It respects the point while protecting everyone's time.",
    tags: ["rambling"],
  },
  {
    id: "ph-dont-know", category: "phrases",
    front: "You don't know the answer to an executive's question. What's the confident response?",
    back: "“I don't have that number with me. I'll send it to you by tomorrow.”",
    why: "Admitting it cleanly plus a specific follow-up sounds more senior than guessing.",
    tags: ["hedging"],
  },

  // ---- Japanese-English pitfalls ----
  {
    id: "jp-i-think", category: "pitfalls",
    front: "“I think we should launch in April. I think the market is ready. I think…”",
    back: "Use “I think” at most once. State facts as facts: “The market is ready.”",
    why: "In English, repeated “I think” sounds unsure, not polite. Keep it for genuine opinions.",
    tags: ["hedging"],
  },
  {
    id: "jp-explain-about", category: "pitfalls",
    front: "“Let me explain about our new product.”",
    back: "“Let me explain our new product.” (also: discuss X, consider X — no “about”)",
    why: "Explain, discuss and consider take a direct object. “Talk about” does take “about”.",
    tags: ["grammar_pattern"],
  },
  {
    id: "jp-difficult", category: "pitfalls",
    front: "You mean “no”, so you say: “That might be a little bit difficult.”",
    back: "“That won't work for us, because…” — or offer an alternative.",
    why: "English speakers often hear “difficult” as “possible with effort” and keep pushing. Be clear, then be kind.",
    example: "“We can't do March. We could do a smaller release in April.”",
    tags: ["hedging", "no_clear_point"],
  },
  {
    id: "jp-sorry", category: "pitfalls",
    front: "“Sorry, sorry for my poor English. Sorry, can I ask…”",
    back: "“Thanks for your patience.” / “Quick question: …”",
    why: "Frequent apologies lower your authority. Thank people instead, and never apologise for your English.",
    tags: ["hedging"],
  },
  {
    id: "jp-do-our-best", category: "pitfalls",
    front: "A partner asks if you can deliver by June. You say: “We will do our best.”",
    back: "Commit to something specific: “Yes, we'll deliver by June 15.” or “We can do the core features by June; the rest by July.”",
    why: "“We'll do our best” often sounds like “probably not” in English business culture.",
    tags: ["hedging", "vague_wording"],
  },
  {
    id: "jp-background-first", category: "pitfalls",
    front: "Japanese style builds background first and reaches the conclusion at the end. What changes in English meetings?",
    back: "Conclusion first, then background only if asked.",
    why: "Many international listeners stop following before the conclusion arrives. Flip the order.",
    example: "“We should delay the launch. Want me to walk through why?”",
    tags: ["buried_lead"],
  },
  {
    id: "jp-please-confirm", category: "pitfalls",
    front: "“Please confirm it.” (meaning: please check)",
    back: "“Could you check this?” / “Can you confirm the date?”",
    why: "“Confirm” means verify something specific. “Check” is the general word.",
    tags: ["grammar_pattern", "vague_wording"],
  },
  {
    id: "jp-maybe-facts", category: "pitfalls",
    front: "“Maybe our sales were 3 billion yen last year.”",
    back: "“Our sales were about 3 billion yen.”",
    why: "“Maybe” on a fact sounds like you don't know your own numbers. Use “about” or “roughly” for estimates.",
    tags: ["hedging"],
  },

  // ---- Natural delivery ----
  {
    id: "dl-stress-new", category: "delivery",
    front: "Which word do you stress in: “We need a decision by Friday.”?",
    back: "The new or important information: “We need a decision by FRIday.”",
    why: "English uses stress to point at what matters. Flat stress makes everything sound equally (un)important.",
    tags: ["pace_too_fast"],
  },
  {
    id: "dl-chunk", category: "delivery",
    front: "You speak in one long stream and people lose track. What's the fix?",
    back: "Chunk your speech: short phrases with a brief pause between them.",
    why: "Pauses give listeners time to process — and make you sound calm and in control.",
    example: "“The bottom line is | we need a decision | by Friday.”",
    tags: ["pace_too_fast", "rambling"],
  },
  {
    id: "dl-pause-not-um", category: "delivery",
    front: "You say “um” and “uh” while thinking. What do you do instead?",
    back: "Close your mouth and pause silently.",
    why: "A one-second silence sounds deliberate. Fillers sound like hesitation.",
    tags: ["filler_words", "long_pauses"],
  },
  {
    id: "dl-numbers", category: "delivery",
    front: "How do you say 13 vs 30 so nobody mishears?",
    back: "thirTEEN (stress the end) vs THIRty (stress the start). For key numbers, add context: “thirteen — one-three”.",
    why: "-teen and -ty numbers are a classic source of costly misunderstandings in meetings.",
    tags: ["pace_too_fast"],
  },
  {
    id: "dl-falling", category: "delivery",
    front: "Your recommendations sound like questions. Why?",
    back: "Rising intonation at the end. Let statements fall: “I recommend we launch in April.” ↘",
    why: "Falling intonation signals certainty. Save the rise for real yes/no questions.",
    tags: ["hedging"],
  },
  {
    id: "dl-gonna", category: "delivery",
    front: "When is “gonna” / “wanna” OK?",
    back: "In conversation, yes. In a formal pitch or with a large audience, say “going to” clearly.",
    why: "Reductions sound natural one-to-one, but clarity matters more than sounding native when stakes are high.",
    tags: ["pace_too_fast"],
  },
];

export function tipById(id: string): Tip | undefined {
  return TIPS.find((t) => t.id === id);
}
