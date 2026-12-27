import { site, topics } from "@/lib/content";
import { ContactForm } from "./ContactForm";

// Server-side wrapper: passes the form just what it needs.
export function Contact({ topic, event }: { topic?: string; event?: boolean }) {
  return <ContactForm email={site.email} topics={topics} topic={topic} event={event} />;
}
