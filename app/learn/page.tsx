"use client";
import { useEffect, useMemo, useState } from "react";
import { useAppData } from "@/lib/useApp";
import { getTipStates, saveTipStates } from "@/lib/storage";
import { buildQueue, previewInterval, rateTip, type Rating, type TipState } from "@/lib/tipSrs";
import { TIP_CATEGORIES, TIPS, type Tip, type TipCategory } from "@/lib/tips";
import { WEAKNESS_INFO } from "@/lib/rubric";
import { say, stopSpeaking } from "@/lib/voice";
import { Icon } from "@/components/Icon";

type View = "review" | "library";

export default function LearnPage() {
  const { ready, weaknesses, settings, status } = useAppData();
  const [view, setView] = useState<View>("review");
  const [states, setStates] = useState<Record<string, TipState>>({});
  const [queue, setQueue] = useState<{ tip: Tip; isNew: boolean }[]>([]);
  const [revealed, setRevealed] = useState(false);
  const [doneCount, setDoneCount] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const s = getTipStates();
    setStates(s);
    setQueue(buildQueue({ states: s, weaknesses }));
    setLoaded(true);
    return () => stopSpeaking();
  }, [ready, weaknesses]);

  const card = queue[0];
  const rate = (r: Rating) => {
    if (!card) return;
    const next = { ...states, [card.tip.id]: rateTip(states[card.tip.id], card.tip.id, r) };
    setStates(next);
    saveTipStates(next);
    stopSpeaking();
    // "Again" puts the card back at the end of today's queue, like a flashcard app.
    setQueue((q) => (r === "again" ? [...q.slice(1), { ...q[0], isNew: false }] : q.slice(1)));
    setRevealed(false);
    if (r !== "again") setDoneCount((n) => n + 1);
  };
  const listen = (t: string) => say(t.replace(/[“”]/g, ""), { serverTts: !!status?.serverTts, voiceName: settings.voiceName });

  const learned = Object.keys(states).length;
  const dueCount = queue.filter((x) => !x.isNew).length;
  const newCount = queue.filter((x) => x.isNew).length;

  if (!ready || !loaded) return null;

  return (
    <div className="space-y-5 pt-4">
      <header className="flex items-end justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Learn</h1>
          <p className="text-sm text-ink-3">Tips to read on the go — no speaking needed.</p>
        </div>
        <p className="text-sm tabular text-ink-2">{learned}/{TIPS.length}</p>
      </header>

      <div className="grid grid-cols-2 gap-1 rounded-2xl bg-surface-2 p-1" role="tablist">
        {([["review", "Review"], ["library", "Library"]] as const).map(([v, l]) => (
          <button key={v} role="tab" aria-selected={view === v} onClick={() => setView(v)} className={`rounded-xl py-2 text-sm font-semibold ${view === v ? "bg-surface text-ink shadow-sm" : "text-ink-3"}`}>{l}</button>
        ))}
      </div>

      {view === "review" && (
        card ? (
          <section className="space-y-4" aria-live="polite">
            <p className="text-xs text-ink-3 tabular">{dueCount > 0 && `${dueCount} to review`}{dueCount > 0 && newCount > 0 && " · "}{newCount > 0 && `${newCount} new`}{doneCount > 0 && ` · ${doneCount} done`}</p>
            <article className="card space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="pill bg-accent-soft px-2.5 py-1 text-[11px] font-semibold text-accent">{TIP_CATEGORIES[card.tip.category].name}</span>
                {card.isNew && <span className="text-[11px] font-medium text-ink-3">New</span>}
              </div>
              <p className="text-lg font-medium leading-relaxed">{card.tip.front}</p>
              {!revealed ? (
                <p className="text-sm text-ink-3">How would you handle it? Think, then reveal.</p>
              ) : (
                <div className="space-y-3 border-t border-line pt-4">
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-[17px] font-semibold leading-relaxed text-accent">{card.tip.back}</p>
                    <button onClick={() => listen(card.tip.example ?? card.tip.back)} className="shrink-0 p-1 text-accent" aria-label="Listen (earphones)"><Icon name="speaker" size={20} /></button>
                  </div>
                  <p className="text-[15px] leading-relaxed text-ink-2">{card.tip.why}</p>
                  {card.tip.example && <p className="rounded-xl bg-surface-2 p-3 text-[15px] leading-relaxed">{card.tip.example}</p>}
                </div>
              )}
            </article>
            <div className="above-tabbar -mx-4 bg-gradient-to-t from-bg via-bg to-bg/0 px-4 pb-2 pt-4">
            {!revealed ? (
              <button onClick={() => setRevealed(true)} className="w-full rounded-2xl bg-accent py-4 text-lg font-semibold text-accent-ink">Show the tip</button>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {([["again", "Again"], ["good", "Got it"], ["easy", "Easy"]] as const).map(([r, l]) => (
                  <button key={r} onClick={() => rate(r)} className={`rounded-2xl py-3 font-semibold ${r === "good" ? "bg-accent text-accent-ink" : "border border-line bg-surface text-ink"}`}>
                    {l}
                    <span className={`block text-[11px] font-normal tabular ${r === "good" ? "text-accent-ink/80" : "text-ink-3"}`}>{previewInterval(states[card.tip.id], r)}</span>
                  </button>
                ))}
              </div>
            )}
            </div>
          </section>
        ) : (
          <section className="card space-y-2 p-6 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-good/15 text-good"><Icon name="check" size={26} /></div>
            <p className="text-lg font-semibold">{doneCount > 0 ? `${doneCount} tip${doneCount === 1 ? "" : "s"} done — nice.` : "You're all caught up."}</p>
            <p className="text-sm text-ink-2">New tips unlock tomorrow, and reviews come back when they're due. Browse the Library anytime.</p>
            <button onClick={() => setView("library")} className="pt-2 text-sm font-semibold text-accent">Open the Library</button>
          </section>
        )
      )}

      {view === "library" && <Library states={states} weaknesses={weaknesses.map((w) => w.tag)} onListen={listen} />}
    </div>
  );
}

function Library({ states, weaknesses, onListen }: { states: Record<string, TipState>; weaknesses: string[]; onListen: (t: string) => void }) {
  const [open, setOpen] = useState<string | null>(null);
  const forYou = useMemo(() => TIPS.filter((t) => t.tags.some((g) => weaknesses.includes(g))).slice(0, 6), [weaknesses]);
  const sections: [string, string, Tip[]][] = [
    ...(forYou.length ? [["foryou", "For your habits", forYou] as [string, string, Tip[]]] : []),
    ...(Object.keys(TIP_CATEGORIES) as TipCategory[]).map((c) => [c, TIP_CATEGORIES[c].name, TIPS.filter((t) => t.category === c)] as [string, string, Tip[]]),
  ];
  return (
    <div className="space-y-5">
      {sections.map(([key, name, tips]) => (
        <section key={key}>
          <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-ink-3">{name}</h2>
          {key === "foryou" && <p className="-mt-1 mb-2 px-1 text-xs text-ink-3">Based on what the coach has noticed: {[...new Set(weaknesses)].slice(0, 2).map((w) => WEAKNESS_INFO[w as keyof typeof WEAKNESS_INFO]?.label.toLowerCase()).join(", ")}.</p>}
          <ul className="card divide-y divide-line">
            {tips.map((t) => {
              const id = `${key}-${t.id}`;
              const isOpen = open === id;
              const st = states[t.id];
              return (
                <li key={id}>
                  <button onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen} className="flex w-full items-start justify-between gap-3 px-4 py-3 text-left">
                    <span className="text-[15px] leading-snug">{t.front}</span>
                    <span className={`mt-0.5 shrink-0 text-[11px] ${st ? "text-good" : "text-ink-3"}`}>{st ? "✓" : ""}</span>
                  </button>
                  {isOpen && (
                    <div className="space-y-2 px-4 pb-4 text-[15px] leading-relaxed">
                      <div className="flex items-start justify-between gap-3">
                        <p className="font-semibold text-accent">{t.back}</p>
                        <button onClick={() => onListen(t.example ?? t.back)} className="shrink-0 p-1 text-accent" aria-label="Listen (earphones)"><Icon name="speaker" size={18} /></button>
                      </div>
                      <p className="text-ink-2">{t.why}</p>
                      {t.example && <p className="rounded-xl bg-surface-2 p-3">{t.example}</p>}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
