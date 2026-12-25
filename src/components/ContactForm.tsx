"use client";
import { FormEvent, useState } from "react";
import { services, site } from "@/lib/content";

// Opens the visitor's own email app with the message filled in. No server, database or paid service.
export function ContactForm() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `${f.get("topic")} enquiry from ${f.get("name")}`;
    const body = `${f.get("message")}\n\nName: ${f.get("name")}`;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }
  return (
    <form onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>What is this about?
        <select name="topic" defaultValue={services[0][0]}>
          {services.map(([s]) => <option key={s}>{s}</option>)}
          <option>Job opportunity</option>
          <option>Something else</option>
        </select>
      </label>
      <label>Message<textarea name="message" rows={5} required /></label>
      <button type="submit">Open email with this message</button>
      <p role="status">{sent ? `If your email app did not open, write to ${site.email}.` : ""}</p>
    </form>
  );
}
