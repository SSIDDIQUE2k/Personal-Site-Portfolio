import type { Metadata } from "next";
import Link from "next/link";
import { bc, career, education, experience, projects, shown, site, skills } from "@/lib/content";

export const metadata: Metadata = { title: "Printable resume", description: `Resume of ${site.name}, Brooklyn: operations, technology operations and live broadcast production.`, alternates: { canonical: "/resume" } };

// The print version of the experience page. Same data, so the page and the PDF cannot disagree.
// The PDF in /public is printed from this page by scripts/resume-pdf.mjs.
export default function Resume() {
  const contact = [
    <a key="e" href={`mailto:${site.email}`}>{site.email}</a>,
    <a key="p" href={site.phoneHref}>{site.phone}</a>,
    <a key="w" href={site.url}>ssiddique2k.com</a>,
    ...(shown(site.linkedin) ? [<a key="l" href={site.linkedin.href}>{site.linkedin.href.replace("https://www.", "")}</a>] : []),
    <a key="g" href={site.github}>github.com/SSIDDIQUE2k</a>,
  ];
  return (
    <div className="w cv">
      <h1>{site.name}</h1>
      <p className="cv-contact">Brooklyn, NY · {contact.flatMap((c, i) => (i ? [" · ", c] : [c]))}</p>
      <p className="actions noprint"><a className="btn" href="/resume.pdf" download="Shazib-Siddique-Resume.pdf">Download PDF</a> <Link className="btn ghost" href="/experience">Back to experience</Link></p>
      <p className="cv-pos">{career.positioning}</p>
      <h2>Experience</h2>
      <section className="cv-job">
        <div className="cv-line"><b>{bc.short}</b><span>{bc.place}</span></div>
        {bc.resumeRoles.map((r) => <div className="cv-line" key={r.title}><i>{r.title}</i><span>{r.when}</span></div>)}
        {bc.groups.map((g) => (
          <div className="cv-area" key={g.name}>
            <h3>{g.name}</h3>
            <ul>{g.resume.map((q) => <li key={q}>{q}</li>)}</ul>
          </div>
        ))}
      </section>
      {experience.map((x) => (
        <section className="cv-job" key={x.org}>
          <div className="cv-line"><b>{x.org}</b><span>{x.place}</span></div>
          <div className="cv-line"><i>{x.title}</i><span>{x.when ?? ""}</span></div>
          {x.points.length > 0 && <ul>{x.points.filter((q) => !x.resumeSkip?.includes(q)).map((q) => <li key={q}>{q}</li>)}</ul>}
        </section>
      ))}
      <h2>Projects</h2>
      <ul>{projects.filter((p) => p.group !== "production" && !p.employer && !p.hideOnResume).map((p) => <li key={p.slug}><b>{p.title}</b>: {p.resumeLine ?? p.summary}</li>)}</ul>
      <h2>Education and certifications</h2>
      <p><b>{education[0].name}</b>, {education[0].detail}</p>
      <p>{education.slice(1).map((e, i) => <span key={e.name}>{i ? " | " : ""}<b>{e.name}</b>, {e.detail}</span>)}</p>
      <h2>Skills</h2>
      <ul>{skills.map(([k, v]) => <li key={k}><b>{k}:</b> {v}</li>)}</ul>
    </div>
  );
}
