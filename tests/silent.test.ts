import { describe, expect, it } from "vitest";
import { overallScore } from "@/lib/rubric";
import { demoAnalysis } from "@/lib/demo";
import { mergeAiAnalysis } from "@/lib/merge";
import { transcriptMetrics } from "@/lib/metrics";
import { analysisPrompt } from "@/lib/prompts";
import { pickQuestion, QUESTIONS } from "@/lib/questions";
import { retryWordBudget, typingLimitSec } from "@/lib/plan";
import type { Attempt } from "@/lib/types";

const q = QUESTIONS[0];
const typed = (t: string, sec = 90): Attempt => ({
  transcript: t,
  durationSec: sec,
  audio: { durationSec: sec, speakingSec: 0, longestPauseSec: 0, pauseCount: 0, available: false },
  text: transcriptMetrics(t, sec),
  mode: "text",
});
const answer = "The biggest challenge is fragmentation. First, there are over twenty QR payment brands, so merchants are confused. For example, a small shop in Osaka may need five terminals. That's why consolidation will decide the winners.";

describe("silent (typed) practice", () => {
  it("leaves delivery out of the overall score and rescales the other weights", () => {
    const s = { clarity: 8, structure: 8, conciseness: 8, vocabulary: 8, delivery: 0 };
    expect(overallScore(s)).toBe(68); // delivery 0 drags it down when included
    expect(overallScore(s, { includeDelivery: false })).toBe(80); // ignored when typed
  });

  it("demo analysis marks delivery as not assessed and asks for a word-budget retry", () => {
    const a = demoAnalysis(q, typed(answer), typingLimitSec(60));
    expect(a.deliveryAssessed).toBe(false);
    expect(a.deliveryNote).toMatch(/Silent practice/);
    expect(a.retryChallenge).toMatch(/Write it again in about half the words/);
    expect(["pace_too_fast", "pace_too_slow", "long_pauses", "filler_words"]).not.toContain(a.improvement.tag);
  });

  it("AI analysis of a typed answer never counts a delivery score", () => {
    const m = mergeAiAnalysis({ scores: { clarity: 8, structure: 8, conciseness: 8, vocabulary: 8 } }, q, typed(answer), 120);
    expect(m.deliveryAssessed).toBe(false);
    expect(m.overall).toBe(80);
  });

  it("tells the coach the answer was typed and asks for a word-based retry", () => {
    const p = analysisPrompt({ question: q, attempt: typed(answer), targetSec: 120, notesLanguage: "en" });
    expect(p).toMatch(/SILENT PRACTICE/);
    expect(p).toMatch(/half the words/);
    const spoken = analysisPrompt({ question: q, attempt: { ...typed(answer), mode: "voice" }, targetSec: 60, notesLanguage: "en" });
    expect(spoken).not.toMatch(/SILENT PRACTICE/);
  });

  it("skips pure delivery drills unless that module is chosen", () => {
    for (let i = 0; i < 20; i++) {
      const pick = pickQuestion({ focus: "delivery", difficulty: 1, recentIds: [], exclude: ["delivery"], random: () => i / 20 });
      expect(pick.module).not.toBe("delivery");
    }
    expect(pickQuestion({ focus: "business", difficulty: 2, recentIds: [], module: "delivery", exclude: ["delivery"] }).module).toBe("delivery");
  });

  it("gives typing double time and a half-length word budget", () => {
    expect(typingLimitSec(60)).toBe(120);
    expect(retryWordBudget(70)).toBe(35);
    expect(retryWordBudget(8)).toBe(10); // never an impossible budget
  });
});

describe("demo rewrite", () => {
  it("doesn't add a second conclusion when the answer already has one", () => {
    const a = demoAnalysis(q, typed("The biggest challenge is fragmentation. Over twenty QR brands confuse merchants. That's why consolidation matters."), 60);
    expect(a.improvedVersion.match(/That's why/g)?.length).toBe(1);
  });
});
