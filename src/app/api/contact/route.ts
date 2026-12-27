import { site } from "@/lib/content";

// Needs RESEND_API_KEY and CONTACT_FROM (a verified sender) in the host's variables.
// Without them it answers 503 and the form falls back to the visitor's email app.
const hits = new Map<string, number[]>();

export async function POST(req: Request) {
  const fail = (status: number, error: string) => Response.json({ error }, { status });
  const origin = req.headers.get("origin");
  if (origin && URL.parse(origin)?.host !== req.headers.get("host")) return fail(403, "Not allowed."); // "null" or junk origins are refused, not crashed on
  if (Number(req.headers.get("content-length") ?? 0) > 10_000) return fail(400, "That message is too long.");

  const raw = await req.text();
  if (raw.length > 10_000) return fail(400, "That message is too long.");
  let d: Record<string, unknown>;
  try { d = JSON.parse(raw); } catch { return fail(400, "The message could not be read."); }
  const get = (k: string) => (typeof d?.[k] === "string" ? (d[k] as string).trim() : "");

  if (get("company")) return Response.json({ ok: true }); // bots fill the hidden field
  const [name, email, topic, message] = ["name", "email", "topic", "message"].map(get);
  if (!name || name.length > 100 || /[\r\n]/.test(name)) return fail(400, "Please enter your name.");
  if (email.length > 200 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail(400, "Please enter a valid email address.");
  if (!message || message.length > 4000) return fail(400, "Please write a message of up to 4,000 characters.");

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  if (!key || !from) return fail(503, "Email delivery is not set up.");

  const ip = req.headers.get("x-real-ip") ?? req.headers.get("x-forwarded-for")?.split(",").pop()?.trim() ?? "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  if (recent.length >= 5) return fail(429, "Too many messages. Please try again in a few minutes.");
  if (hits.size > 1000) hits.clear();
  hits.set(ip, [...recent, now]);

  // RESEND_API_URL exists only so tests can point delivery at a local mock.
  const r = await fetch(process.env.RESEND_API_URL ?? "https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: site.email, reply_to: email, subject: `${topic.replace(/[\r\n]/g, " ").slice(0, 80)} enquiry from ${name}`, text: `${message}\n\nName: ${name}\nEmail: ${email}` }),
    signal: AbortSignal.timeout(8000),
  }).catch(() => null);
  return r?.ok ? Response.json({ ok: true }) : fail(502, "The message could not be sent.");
}
