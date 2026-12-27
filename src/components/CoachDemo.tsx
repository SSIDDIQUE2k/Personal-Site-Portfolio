"use client";
import { useState } from "react";

// The fixed rule from the plugin's MockProvider.java, run on a made-up account:
// continue a quest that is in progress, otherwise train the lowest free-to-play skill.
const skills = ["Attack", "Strength", "Fishing"] as const;

export function CoachDemo() {
  const [quest, setQuest] = useState(true);
  const [shareQuests, setShareQuests] = useState(true);
  const [shareSkills, setShareSkills] = useState(true);
  // Keep what was typed, so clearing a field and typing a new number works; clamp only when reading it.
  const [levels, setLevels] = useState<Record<string, string>>({ Attack: "10", Strength: "12", Fishing: "1" });
  const level = (s: string) => Math.min(99, Math.max(1, Math.round(Number(levels[s])) || 1));

  const lowest = [...skills].sort((a, b) => level(a) - level(b))[0];
  const [step, why] =
    quest && shareQuests
      ? ["Continue Sheep Shearer (it's already in progress).", "Finishing started quests gives quest points and rewards without new requirements to chase."]
      : shareSkills
        ? [`Train ${lowest} (your lowest free-to-play skill, level ${level(lowest)}).`, "Raising your lowest skill opens more quests and training options."]
        : ["Share skills or quests in settings so the mock rule has something to work with.", "Both are unavailable or switched off."];

  return (
    <section className="demo" aria-labelledby="demo-h">
      <h2 id="demo-h">Try the mock mode</h2>
      <p>A web copy of the plugin&apos;s no-key rule, run on a made-up account. It uses no AI and does no wiki lookup here.</p>
      <div className="split">
        <fieldset>
          <legend>Sample account</legend>
          {skills.map((s) => (
            <label key={s}>{s} level
              <input type="number" min={1} max={99} value={levels[s]} onChange={(e) => setLevels({ ...levels, [s]: e.target.value })} onBlur={() => setLevels({ ...levels, [s]: String(level(s)) })} />
            </label>
          ))}
          <label className="check"><input type="checkbox" checked={quest} onChange={(e) => setQuest(e.target.checked)} />Sheep Shearer is in progress</label>
          <label className="check"><input type="checkbox" checked={shareQuests} onChange={(e) => setShareQuests(e.target.checked)} />Share quests with the coach</label>
          <label className="check"><input type="checkbox" checked={shareSkills} onChange={(e) => setShareSkills(e.target.checked)} />Share skills with the coach</label>
        </fieldset>
        <div className="reply" aria-live="polite">
          <p className="mock">Mock mode. This is not AI output.</p>
          <p><b>Next step:</b> {step}</p>
          <p><b>Why:</b> {why}</p>
        </div>
      </div>
    </section>
  );
}
