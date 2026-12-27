"use client";
import { FormEvent, useEffect, useState } from "react";

// Sends through /api/contact. If email delivery is not configured (or fails), it
// falls back to the visitor's own email app so an enquiry is never lost.
// The button stays off until this script runs, so the browser can never submit the
// form on its own and put the visitor's words in the page address.
// Receives only the email address and topic list, so no other site content is shipped to the browser.
export function ContactForm({ email, topics, topic = topics[0], event = false }: { email: string; topics: string[]; topic?: string; event?: boolean }) {
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => setReady(true), []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ready || busy) return;
    const form = e.currentTarget;
    const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    // Event details travel inside the message, so the server needs no extra fields.
    const details = [["Event date", f.date], ["Venue", f.venue], ["Stream to", f.platform]].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`);
    const data = { name: f.name, email: f.email, topic: f.topic, company: f.company, message: [f.message, ...details].join("\n") };
    setBusy(true);
    setStatus("Sending…");
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (r.ok) {
        form.reset();
        setStatus("Sent. I will reply to the email address you gave.");
        return;
      }
      if (r.status === 400 || r.status === 429) {
        setStatus((await r.json()).error);
        return;
      }
      openEmail(data);
    } catch {
      openEmail(data);
    } finally {
      setBusy(false);
    }
  }

  function openEmail(d: Record<string, string>) {
    const subject = `${d.topic} enquiry from ${d.name}`;
    const body = `${d.message}\n\nName: ${d.name}\nEmail: ${d.email}`;
    location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus(`Your email app should open with the message. If it does not, write to ${email}.`);
  }

  return (
    <form method="post" onSubmit={submit}>
      <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Your email<input name="email" type="email" required maxLength={200} autoComplete="email" /></label>
      <label>What is this about?
        <select name="topic" defaultValue={topic}>
          {topics.map((t) => <option key={t}>{t}</option>)}
        </select>
      </label>
      {event && (
        <div className="row3">
          <label>Event date<input name="date" type="date" /></label>
          <label>Venue<input name="venue" maxLength={120} /></label>
          <label>Stream to<input name="platform" maxLength={80} placeholder="YouTube, Facebook…" /></label>
        </div>
      )}
      <label>Message<textarea name="message" rows={5} required maxLength={3500} /></label>
      <label className="trap" aria-hidden="true">Leave this empty<input name="company" tabIndex={-1} autoComplete="off" /></label>
      <button type="submit" disabled={!ready || busy}>Send message</button>
      <noscript><p>This form needs JavaScript. Email <a href={`mailto:${email}`}>{email}</a> instead.</p></noscript>
      <p role="status">{status}</p>
    </form>
  );
}
