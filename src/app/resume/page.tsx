import type { Metadata } from "next";
import Link from "next/link";
import { education, experience, projects, site, skills } from "@/lib/content";

export const metadata: Metadata = { title: "Resume", description: `Resume of ${site.name}, ${site.role} in Brooklyn: broadcast production, web development and operations.`, alternates: { canonical: "/resume" } };

export default function Resume() {
  return (
    <div className="w cv">
      <h1>{site.name}</h1>
      <p>{site.role}. Brooklyn, New York.</p>
      <p><a href={`mailto:${site.email}`}>{site.email}</a> · <a href={site.phoneHref}>{site.phone}</a> · <a href={site.url}>ssiddique2k.com</a> · <a href={site.github}>github.com/SSIDDIQUE2k</a></p>
      <p className="actions noprint"><a className="btn" href="/resume.pdf" download="Shazib-Siddique-Resume.pdf">Download PDF</a></p>
      <h2>Summary</h2>
      <p>Technical producer and web developer with a BBA in Economics. Works live sports broadcasts for Brooklyn College Athletics and builds business websites.</p>
      <h2>Experience</h2>
      {experience.map((x) => <section key={x.org}><h3>{x.title}, {x.org}</h3><p>{x.when}</p>{x.points.length > 0 && <ul>{x.points.map((q) => <li key={q}>{q}</li>)}</ul>}</section>)}
      <h2>Projects</h2>
      <ul>{projects.slice(1).map((p) => <li key={p.slug}><Link href={`/work/${p.slug}`}>{p.title}</Link>: {p.summary}</li>)}</ul>
      <h2>Skills</h2>
      <ul>{skills.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}</ul>
      <h2>Education and certifications</h2>
      <ul>{education.map(([k, v]) => <li key={k}><b>{k}</b>, {v}</li>)}</ul>
    </div>
  );
}
