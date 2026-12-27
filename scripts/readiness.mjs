// Lists everything still unconfirmed or improvable in src/lib/content.ts.
// Exits with code 1 while any `pending` item remains, so it can gate a deploy.
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../src/lib/content.ts", import.meta.url), "utf8");
const grab = (key) => [...src.matchAll(new RegExp(`${key}:\\s*"((?:[^"\\\\]|\\\\.)*)"`, "g"))].map((m) => m[1]);
const pending = [...grab("pending"), ...grab("whenPending")];
const todo = grab("todo").concat(grab("emailTodo"));
const checks = [...src.matchAll(/factChecks = \[([\s\S]*?)\];/g)].flatMap((m) => [...m[1].matchAll(/"((?:[^"\\]|\\.)*)"/g)].map((x) => `Confirm: ${x[1]}`));
const empty = [];
if (/export const testimonials: Testimonial\[\] = \[\];/.test(src)) empty.push("No client or supervisor quotes yet.");
if (/export const footage: Footage\[\] = \[\];/.test(src)) empty.push("No broadcast footage yet.");
console.log(`BLOCKING (${pending.length}): unconfirmed claims, hidden from the published site`);
pending.forEach((t, i) => console.log(`  ${i + 1}. ${t}`));
console.log(`\nTO IMPROVE (${todo.length + empty.length})`);
[...checks, ...todo, ...empty].forEach((t, i) => console.log(`  ${i + 1}. ${t}`));
process.exit(pending.length ? 1 : 0);
