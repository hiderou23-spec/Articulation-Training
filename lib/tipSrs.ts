import type { WeaknessCard, WeaknessTag } from "./types";
import { TIPS, type Tip } from "./tips";

const MIN = 60_000;
const DAY = 86_400_000;

export type Rating = "again" | "good" | "easy";

export interface TipState {
  id: string;
  reps: number; // successful reviews in a row
  intervalDays: number;
  ease: number;
  due: number; // epoch ms
  lapses: number;
  introducedAt: number;
}

/** SM-2 style scheduling for tip cards (same idea as a vocabulary flashcard app). */
export function rateTip(prev: TipState | undefined, id: string, rating: Rating, now = Date.now()): TipState {
  const s: TipState = prev ?? { id, reps: 0, intervalDays: 0, ease: 2.5, due: now, lapses: 0, introducedAt: now };
  if (rating === "again") {
    return { ...s, reps: 0, intervalDays: 0, ease: Math.max(1.3, s.ease - 0.2), due: now + 10 * MIN, lapses: prev ? s.lapses + 1 : 0 };
  }
  let interval: number;
  if (s.reps === 0) interval = rating === "easy" ? 4 : 1;
  else if (s.reps === 1) interval = rating === "easy" ? 7 : 3;
  else interval = Math.round(s.intervalDays * s.ease * (rating === "easy" ? 1.3 : 1));
  interval = Math.min(180, Math.max(1, interval));
  return { ...s, reps: s.reps + 1, intervalDays: interval, ease: rating === "easy" ? Math.min(3, s.ease + 0.15) : s.ease, due: now + interval * DAY };
}

/** Human label for what a rating would schedule, e.g. "<10m", "3d". */
export function previewInterval(prev: TipState | undefined, rating: Rating, now = Date.now()): string {
  const n = rateTip(prev, prev?.id ?? "x", rating, now);
  const ms = n.due - now;
  if (ms < DAY) return "<10m";
  const d = Math.round(ms / DAY);
  return d < 30 ? `${d}d` : `${Math.round(d / 30)}mo`;
}

/** Rank how relevant a tip is to the user's tracked speaking weaknesses. */
function relevance(tip: Tip, weaknesses: WeaknessCard[]): number {
  let score = 0;
  for (const w of weaknesses) {
    if (tip.tags.includes(w.tag)) score += 1 + w.seen + w.lapses * 2;
  }
  return score;
}

export function newTipsToday(states: Record<string, TipState>, now = Date.now()): number {
  const start = new Date(now);
  start.setHours(0, 0, 0, 0);
  return Object.values(states).filter((s) => s.introducedAt >= start.getTime()).length;
}

/**
 * Today's review queue: due cards first (most overdue first), then new cards up to the
 * daily limit — the ones matching your weaknesses first, then in deck order.
 */
export function buildQueue(opts: { states: Record<string, TipState>; weaknesses: WeaknessCard[]; newPerDay?: number; max?: number; now?: number }): { tip: Tip; isNew: boolean }[] {
  const now = opts.now ?? Date.now();
  const max = opts.max ?? 12;
  const newLeft = Math.max(0, (opts.newPerDay ?? 5) - newTipsToday(opts.states, now));
  const due = TIPS.filter((t) => opts.states[t.id] && opts.states[t.id].due <= now).sort((a, b) => opts.states[a.id].due - opts.states[b.id].due);
  const fresh = TIPS.map((t, i) => ({ t, i, r: relevance(t, opts.weaknesses) }))
    .filter(({ t }) => !opts.states[t.id])
    .sort((a, b) => b.r - a.r || a.i - b.i)
    .slice(0, newLeft)
    .map(({ t }) => t);
  return [...due.map((tip) => ({ tip, isNew: false })), ...fresh.map((tip) => ({ tip, isNew: true }))].slice(0, max);
}

/** Tips that address a given weakness (for "Learn the fix" links from feedback and the Coach). */
export function tipsForWeakness(tag: WeaknessTag): Tip[] {
  return TIPS.filter((t) => t.tags.includes(tag));
}
