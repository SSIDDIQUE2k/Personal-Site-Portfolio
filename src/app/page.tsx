import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { education, experience, projects, services, site, skills } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const names = ["Brooklyn College Athletics", "David & Sons Barbershop", "N&C Reset Remodeling", "Cyblime Cycling Club"];
const intro = "I work live broadcasts for Brooklyn College Athletics and build websites for businesses. My economics degree and athletics operations work mean I look at what the job needs, not only at the code.";

export default function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="headline">
        <div className="w lead">
          <h1 id="headline">{"I put games on air and businesses online.".split(" ").map((w, i) => <span className="rise" style={{ animationDelay: `${i * 0.06}s` }} key={i}>{w} </span>)}</h1>
          <p>I&apos;m {site.name}, a technical producer and web developer in Brooklyn. I run the live side of college sports broadcasts and build websites that businesses can put to work.</p>
          <p className="actions"><a className="btn light" href="#work">Explore my work</a><a className="btn line" href="#contact">Work with me</a></p>
          <p className="more"><Link href="/resume">View resume</Link><a href={`mailto:${site.email}`}>Contact me</a></p>
        </div>
        <div className="me"><Image src="/me-cut.webp" alt={site.name} width={488} height={803} priority sizes="(max-width:760px) 74vw, 40vw" /></div>
      </section>

      <div className="names"><ul aria-label="Organizations and sites I have worked on">{[0, 1].flatMap((k) => names.map((n) => <li key={k + n} aria-hidden={k === 1 || undefined}>{n}</li>))}</ul></div>

      <section className="dark" id="about" aria-label="About">
        <div className="w">
          <p className="say">{intro.split(" ").map((w, i) => <span key={i}>{w} </span>)}</p>
          <dl className="facts">
            <div><dt>60+</dt><dd>live events I produce a year</dd></div>
            <div><dt>2022</dt><dd>with Brooklyn College Athletics since</dd></div>
            <div><dt>AWS</dt><dd>Certified Cloud Practitioner, 2025</dd></div>
          </dl>
        </div>
      </section>

      <section className="pad" id="work" aria-labelledby="work-h">
        <div className="w">
          <h2 id="work-h">Selected work</h2>
          <div className="cards">
            {projects.map((p) => (
              <article key={p.slug} className={p.slug === "osrs-coach" ? "tall" : undefined}>
                <Link className="pic" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true"><Image src={p.cover.src} alt="" width={p.cover.w} height={p.cover.h} sizes="(max-width:760px) 92vw, 45vw" /></Link>
                <p className="kind">{p.kind}</p>
                <h3><Link href={`/work/${p.slug}`}>{p.title}</Link></h3>
                <p>{p.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pad tint" id="experience" aria-labelledby="exp-h">
        <div className="w split">
          <div>
            <h2 id="exp-h">Experience</h2>
          </div>
          <div>
            <ul className="rows">
              {experience.map((x) => (
                <li key={x.org}><b>{x.when}</b><div><h3>{x.title}</h3><p>{x.org}</p>{x.points.length > 0 && <ul className="dots">{x.points.map((q) => <li key={q}>{q}</li>)}</ul>}</div></li>
              ))}
            </ul>
            <p><Link className="btn" href="/resume">View resume</Link></p>
          </div>
        </div>
      </section>

      <section className="pad" id="skills" aria-labelledby="skills-h">
        <div className="w split">
          <h2 id="skills-h">Technical skills</h2>
          <ul className="rows">{skills.map(([k, v]) => <li key={k}><h3>{k}</h3><p>{v}</p></li>)}{education.slice(0, 2).map(([k, v]) => <li key={k}><h3>{k}</h3><p>{v}</p></li>)}</ul>
        </div>
      </section>

      <section className="pad dark" id="services" aria-labelledby="serv-h">
        <div className="w">
          <h2 id="serv-h">Freelance services</h2>
          <p className="sub">I work on my own, so you talk to the person doing the work.</p>
          <ul className="serv">{services.map(([k, v]) => <li key={k}><h3>{k}</h3><p>{v}</p></li>)}</ul>
          <p><a className="btn light" href="#contact">Start a project enquiry</a></p>
        </div>
      </section>

      <section className="pad" id="contact" aria-labelledby="contact-h">
        <div className="w split">
          <div>
            <h2 id="contact-h">Work with me</h2>
            <p className="sub">Hiring for broadcast or technical operations, or need a website? Tell me what you need.</p>
            <p className="big"><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="big"><a href={site.phoneHref}>{site.phone}</a></p>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
