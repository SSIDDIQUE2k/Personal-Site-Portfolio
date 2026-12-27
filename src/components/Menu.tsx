"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

// A plain row of links on wide screens, a disclosure button on phones.
export function Menu({ items }: { items: string[][] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      document.querySelector<HTMLButtonElement>(".menu-btn")?.focus();
    };
    // A tap anywhere outside the header closes the menu too.
    const outside = (e: PointerEvent) => { if (!(e.target as Element).closest(".bar")) setOpen(false); };
    addEventListener("keydown", esc);
    addEventListener("pointerdown", outside);
    return () => { removeEventListener("keydown", esc); removeEventListener("pointerdown", outside); };
  }, [open]);
  return (
    <nav aria-label="Main">
      <button type="button" className="menu-btn" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
      <ul id="menu" className={open ? "open" : undefined}>
        {items.map(([l, h]) => <li key={h}><Link href={h} onClick={() => setOpen(false)}>{l}</Link></li>)}
      </ul>
    </nav>
  );
}
