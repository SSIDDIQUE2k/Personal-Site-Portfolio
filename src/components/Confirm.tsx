import { REVIEW } from "@/lib/content";

// Review builds only (NEXT_PUBLIC_REVIEW=1). A normal build renders nothing here.
// "pending": the claim next to it is unconfirmed and is left out of normal builds.
// "todo": the text is verified but could be stronger.
export function Confirm({ pending, todo, note }: { pending?: string; todo?: string; note?: string }) {
  if (!REVIEW) return null;
  const text = pending ?? todo ?? note;
  if (!text) return null;
  return (
    <p className={pending ? "confirm pending" : "confirm"}>
      <b>{pending ? "Unconfirmed, hidden on the published site:" : "To improve:"}</b> {text}
    </p>
  );
}
