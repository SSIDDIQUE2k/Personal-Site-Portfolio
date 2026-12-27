import { signal } from "@/lib/content";

export function SignalPath() {
  return (
    <ol className="signal">
      {signal.map((s) => (
        <li key={s.step}>
          <h3>{s.step}</h3>
          <p>{s.text}</p>
        </li>
      ))}
    </ol>
  );
}
