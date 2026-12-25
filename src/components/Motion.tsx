"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// Scroll-lit intro text plus a pause control for the moving elements (WCAG 2.2.2).
export function Motion() {
  const [on, setOn] = useState(true);
  const path = usePathname();

  useEffect(() => setOn(document.documentElement.classList.contains("motion")), []);

  useEffect(() => {
    const say = document.querySelector<HTMLElement>(".say");
    if (!say) return;
    const words = Array.from(say.children);
    const frame = () => {
      const r = say.getBoundingClientRect();
      const k = (innerHeight * 0.9 - r.top) / (r.height + innerHeight * 0.3);
      words.forEach((w, i) => w.classList.toggle("lit", i < k * words.length));
    };
    frame();
    addEventListener("scroll", frame, { passive: true });
    return () => removeEventListener("scroll", frame);
  }, [path]);

  if (path !== "/") return null;
  const toggle = () => {
    const next = !on;
    try { localStorage.setItem("motion", next ? "on" : "off"); } catch {}
    document.documentElement.classList.toggle("motion", next);
    setOn(next);
  };
  return (
    <button type="button" className="motion-btn" onClick={toggle}>
      {on ? "Pause motion" : "Play motion"}
    </button>
  );
}
