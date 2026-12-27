import type { Metadata } from "next";
import Link from "next/link";
import { Confirm } from "@/components/Confirm";
import { Testimonials } from "@/components/Testimonials";
import { bc, career, education, experience, factChecks, shown, site, skills } from "@/lib/content";

export const metadata: Metadata = {
  title: "Professional experience",
  description: `${site.name}: operations, procurement, technology operations and live broadcast production at Brooklyn College Athletics since 2022, plus software and accounting experience.`,
  alternates: { canonical: "/experience" },
};

export default function Experience() {
  return (
    <>
      <header className="top">
        <div className="w">
          <p>Professional experience</p>
          <h1>{site.name}</h1>
          <p className="sub">{career.positioning} {career.targets}</p>
          <p className="actions">
            <a className="btn light" href="/resume.pdf" download="Shazib-Siddique-Resume.pdf">Download resume (PDF)</a>
            {shown(site.linkedin) && <a className="btn line" href={site.linkedin.href}>LinkedIn</a>}
            <a className="btn line" href={site.github}>GitHub</a>
          </p>
          <Confirm pending={site.linkedin.pending} />
          {factChecks.map((f) => <Confirm key={f} todo={`Confirm: ${f}`} />)}
        </div>
      </header>

      <section className="pad" aria-labelledby="bc-h">
        <div className="w">
          <div className="job-head">
            <h2 id="bc-h">{bc.short}</h2>
            <p>{bc.org.replace(`${bc.short}, `, "")}<br />{bc.place}, {bc.when}</p>
          </div>
          <ul className="roles">
            {bc.roles.map((r) => (
              <li key={r.title}>
                <b>{r.title}</b><span className="when">{r.when}</span>
                <Confirm todo={"todo" in r ? r.todo : undefined} />
              </li>
            ))}
          </ul>
          <p className="sub">{bc.summary}</p>
          <div className="groups">
            {bc.groups.map((g) => (
              <section key={g.name} className="group" aria-label={g.name}>
                <h3>{g.name}</h3>
                <ul className="dots">{g.points.map((q) => <li key={q}>{q}</li>)}</ul>
                {"evidence" in g && g.evidence && <p className="evidence"><Link href={g.evidence.href}>{g.evidence.label}</Link></p>}
                {"evidence2" in g && g.evidence2 && <p className="evidence"><Link href={g.evidence2.href}>{g.evidence2.label}</Link></p>}
                {"evidence3" in g && g.evidence3 && <p className="evidence"><Link href={g.evidence3.href}>{g.evidence3.label}</Link></p>}
                {"evidence4" in g && g.evidence4 && <p className="evidence"><Link href={g.evidence4.href}>{g.evidence4.label}</Link></p>}
              </section>
            ))}
          </div>
          <p className="actions"><Link className="btn" href="/work/athletics-broadcasts">Broadcast case study</Link><a className="btn ghost" href={site.youtube}>Bulldogs channel on YouTube</a></p>
        </div>
      </section>

      <section className="pad tint" aria-labelledby="more-h">
        <div className="w split">
          <h2 id="more-h">Other experience</h2>
          <ul className="rows">
            {experience.map((x) => (
              <li key={x.org}>
                <b>{x.when ?? (shown({ pending: x.whenPending }) ? "Dates to confirm" : "")}</b>
                <div>
                  <h3>{x.title}</h3>
                  <p>{x.org}, {x.place}</p>
                  {x.points.length > 0 && <ul className="dots">{x.points.map((q) => <li key={q}>{q}</li>)}</ul>}
                  <Confirm pending={x.whenPending} />
                  <Confirm todo={x.todo} />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="pad" aria-labelledby="skills-h">
        <div className="w split">
          <h2 id="skills-h">Skills</h2>
          <ul className="rows skills">{skills.map(([k, v]) => <li key={k}><b>{k}</b><p>{v}</p></li>)}</ul>
        </div>
      </section>

      <section className="pad tint" aria-labelledby="edu-h">
        <div className="w split">
          <h2 id="edu-h">Education and certifications</h2>
          <ul className="rows skills">{education.map((e) => <li key={e.name}><b>{e.name}</b><div><p>{e.detail}</p><Confirm todo={e.todo} /></div></li>)}</ul>
        </div>
      </section>

      <Testimonials page="experience" />

      <section className="pad" aria-labelledby="hire-h">
        <div className="w split">
          <h2 id="hire-h">Talk about a role</h2>
          <div>
            <p className="sub">Email <a href={`mailto:${site.email}`}>{site.email}</a> or call <a href={site.phoneHref}>{site.phone}</a>. You can also use the <Link href="/#contact">contact form</Link>.</p>
            <Confirm todo={site.emailTodo} />
          </div>
        </div>
      </section>
    </>
  );
}
