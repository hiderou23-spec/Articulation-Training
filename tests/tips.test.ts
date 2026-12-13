import { describe, expect, it } from "vitest";
import { TIPS, TIP_CATEGORIES } from "@/lib/tips";
import { buildQueue, newTipsToday, previewInterval, rateTip, tipsForWeakness, type TipState } from "@/lib/tipSrs";
import { isWeaknessTag } from "@/lib/rubric";
import type { WeaknessCard } from "@/lib/types";

const DAY = 86_400_000;
const now = new Date(2026, 11, 13, 8, 0).getTime();

describe("tip deck", () => {
  it("has unique ids, valid categories and valid weakness tags", () => {
    expect(new Set(TIPS.map((t) => t.id)).size).toBe(TIPS.length);
    for (const t of TIPS) {
      expect(TIP_CATEGORIES[t.category]).toBeTruthy();
      expect(t.tags.length).toBeGreaterThan(0);
      for (const g of t.tags) expect(isWeaknessTag(g)).toBe(true);
      expect(t.front && t.back && t.why).toBeTruthy();
    }
  });
  it("covers every category", () => {
    for (const c of Object.keys(TIP_CATEGORIES)) expect(TIPS.some((t) => t.category === c)).toBe(true);
  });
});

describe("tip scheduling", () => {
  it("grows intervals on success and resets on Again", () => {
    let s = rateTip(undefined, "fw-prep", "good", now);
    expect(s.intervalDays).toBe(1);
    s = rateTip(s, "fw-prep", "good", now + DAY);
    expect(s.intervalDays).toBe(3);
    s = rateTip(s, "fw-prep", "good", now + 4 * DAY);
    expect(s.intervalDays).toBeGreaterThan(3);
    const lapsed = rateTip(s, "fw-prep", "again", now + 20 * DAY);
    expect(lapsed.reps).toBe(0);
    expect(lapsed.lapses).toBe(1);
    expect(lapsed.due - (now + 20 * DAY)).toBe(10 * 60_000);
  });
  it("Easy jumps further than Good", () => {
    expect(rateTip(undefined, "x", "easy", now).intervalDays).toBeGreaterThan(rateTip(undefined, "x", "good", now).intervalDays);
    expect(previewInterval(undefined, "again", now)).toBe("<10m");
    expect(previewInterval(undefined, "good", now)).toBe("1d");
  });
});

describe("daily queue", () => {
  it("limits new tips per day and puts your weaknesses first", () => {
    const weak: WeaknessCard[] = [{ tag: "hedging", ease: 2, intervalDays: 1, due: now, seen: 3, lapses: 2, lastSeen: now }];
    const q = buildQueue({ states: {}, weaknesses: weak, newPerDay: 5, now });
    expect(q).toHaveLength(5);
    expect(q.every((x) => x.isNew)).toBe(true);
    expect(q[0].tip.tags).toContain("hedging");
  });
  it("shows due reviews before new tips and stops adding new ones after the daily limit", () => {
    const states: Record<string, TipState> = {};
    // 5 tips introduced today → no new ones left
    for (const t of TIPS.slice(0, 5)) states[t.id] = { ...rateTip(undefined, t.id, "good", now - 60_000), introducedAt: now - 60_000 };
    // one older card that is due now
    states[TIPS[10].id] = { id: TIPS[10].id, reps: 2, intervalDays: 3, ease: 2.5, due: now - DAY, lapses: 0, introducedAt: now - 10 * DAY };
    expect(newTipsToday(states, now)).toBe(5);
    const q = buildQueue({ states, weaknesses: [], newPerDay: 5, now });
    expect(q.map((x) => x.tip.id)).toEqual([TIPS[10].id]);
    expect(q[0].isNew).toBe(false);
  });
  it("finds the tips that fix a weakness", () => {
    expect(tipsForWeakness("buried_lead").length).toBeGreaterThan(2);
  });
});
