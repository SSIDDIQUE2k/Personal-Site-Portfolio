import { footage } from "@/lib/content";

// Broadcast clips Shazib is allowed to show. Renders nothing while the list is empty.
export function Footage() {
  const list = footage.filter((f) => f.permission);
  if (list.length === 0) return null;
  return (
    <div className="footage">
      {list.map((f) => (
        <figure key={f.src}>
          <video controls preload="none" playsInline poster={f.poster} src={f.src} />
          <figcaption>{f.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
