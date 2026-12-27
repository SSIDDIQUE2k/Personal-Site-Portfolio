"use client";
import { useState } from "react";
import type { Broadcast, Comparison } from "@/lib/content";

// Side-by-side YouTube comparison. Nothing loads from YouTube except a thumbnail until a visitor
// presses play or a timestamp; then YouTube's own player loads at that moment (privacy-enhanced domain).
const clock = (t: number) => `${Math.floor(t / 3600)}:${String(Math.floor((t % 3600) / 60)).padStart(2, "0")}:${String(t % 60).padStart(2, "0")}`;

function Player({ id, b, start, onPlay }: { id: string; b: Broadcast; start: number | null; onPlay: () => void }) {
  return (
    <figure className="yt" id={id}>
      <div className="yt-frame">
        {start === null ? (
          <button type="button" className="yt-cover" onClick={onPlay} aria-label={`Play ${b.title}, ${b.date}, on YouTube`}>
            {/* YouTube's own thumbnail, served by YouTube. */}
            <img src={`https://i.ytimg.com/vi/${b.id}/hqdefault.jpg`} alt="" loading="lazy" width={480} height={360} />
            <span className="yt-play" aria-hidden="true" />
          </button>
        ) : (
          <iframe
            key={start}
            src={`https://www.youtube-nocookie.com/embed/${b.id}?start=${start}&autoplay=1&rel=0`}
            title={`${b.title}, ${b.date}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
      <figcaption>
        <span className={`era ${b.era}`}>{b.era === "before" ? "Before" : "After"}</span>
        <b>{b.title}</b>
        <span>{b.date}. {b.note} Streams up to {b.max}.</span>
        <a href={`https://www.youtube.com/watch?v=${b.id}`} target="_blank" rel="noopener">Watch on YouTube</a>
      </figcaption>
    </figure>
  );
}

export function BroadcastCompare({ comparisons, broadcasts }: { comparisons: Comparison[]; broadcasts: Record<string, Broadcast> }) {
  const [key, setKey] = useState(comparisons[0].key);
  const [starts, setStarts] = useState<{ before: number | null; after: number | null }>({ before: null, after: null });
  const c = comparisons.find((x) => x.key === key)!;
  const pick = (k: string) => { setKey(k); setStarts({ before: null, after: null }); };
  const seek = (side: "before" | "after", t: number, reveal = false) => {
    setStarts((s) => ({ ...s, [side]: t }));
    // From the list of moments, bring the player into view (on phones it sits above the list).
    if (reveal) requestAnimationFrame(() => document.getElementById(`player-${side}`)?.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }));
  };
  return (
    <div className="compare">
      <div className="compare-tabs" role="tablist" aria-label="Choose a comparison">
        {comparisons.map((x) => (
          <button key={x.key} type="button" role="tab" aria-selected={x.key === key} aria-controls="compare-panel" id={`tab-${x.key}`} onClick={() => pick(x.key)}>{x.tab}</button>
        ))}
      </div>
      <div id="compare-panel" role="tabpanel" aria-labelledby={`tab-${key}`}>
        <div className="players">
          <Player id="player-before" b={broadcasts[c.before]} start={starts.before} onPlay={() => seek("before", 0)} />
          <Player id="player-after" b={broadcasts[c.after]} start={starts.after} onPlay={() => seek("after", 0)} />
        </div>
        <h3 className="moments-h">Moments to compare</h3>
        <p className="moments-sub">Each time opens that broadcast at the moment described.</p>
        <ol className="moments">
          {c.moments.map((m, i) => (
            <li key={m.label}>
              <b>{m.label}</b>
              {(["before", "after"] as const).map((side) => {
                const x = m[side];
                return x ? (
                  <p key={side} className={side}>
                    <button type="button" onClick={() => seek(side, x.t, true)} aria-describedby={`m-${c.key}-${i}-${side}`}>{side === "before" ? "Before" : "After"} {clock(x.t)}</button>
                    <span id={`m-${c.key}-${i}-${side}`}>{x.text}</span>
                  </p>
                ) : (
                  <p key={side} className={`${side} none`}><span className="muted">{side === "before" ? "Before" : "After"}: not shown in the frames checked.</span></p>
                );
              })}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
