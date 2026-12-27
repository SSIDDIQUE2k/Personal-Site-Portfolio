import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Confirm } from "@/components/Confirm";
import { Contact } from "@/components/Contact";
import { ProjectCard } from "@/components/ProjectCard";
import { SignalPath } from "@/components/SignalPath";
import { bc, career, doorLabel, doors, liveOffer, projects, shown, site, skills } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const live = projects.find((p) => p.group === "production")!;
  const sets = [
    { name: "Websites", items: projects.filter((p) => p.group === "web") },
    { name: "Broadcast software", items: projects.filter((p) => p.group === "broadcast") },
    { name: "Apps and tools", items: projects.filter((p) => p.group === "software") },
  ];
  return (
    <>
      <section className="hero" aria-labelledby="headline">
        <div className="w stage">
          <div className="lead">
            <p className="third"><strong>{site.name}</strong><span>{site.brand}, Brooklyn, New York</span></p>
            <h1 id="headline">I put games on air and businesses online.</h1>
            <p className="intro">Technical producer and software developer in Brooklyn.<span className="more"> At Brooklyn College Athletics I run live broadcasts and handle the department&apos;s purchasing, vendors and technology.</span></p>
            <ul className="doors">
              {doors.map((d) => (
                <li key={d.href}><Link href={d.href}><b>{doorLabel(d)}</b><span>{d.text}</span></Link></li>
              ))}
            </ul>
          </div>
          <div className="shot">
            <div className="frame">
              <span className="tally" aria-hidden="true">On air</span>
              <Image src="/me-v2.webp" alt={`Portrait of ${site.name}`} width={488} height={803} priority fetchPriority="high" sizes="(max-width:860px) 60vw, 34vw" />
            </div>
          </div>
        </div>
      </section>

      <section className="pad dark" id="production" aria-labelledby="prod-h">
        <div className="w">
          <h2 id="prod-h">Live production</h2>
          <article className="feature">
            <div className="still"><Image src={live.cover.src} alt={live.cover.alt} width={live.cover.w} height={live.cover.h} sizes="(max-width:860px) 92vw, 40vw" /></div>
            <div>
              <p className="big-number"><b>60+</b> live events a year</p>
              <h3>{live.title}</h3>
              <p>A live game happens once. I run the broadcast, usually alone: cameras in, switching, audio, graphics and the stream out, and I fix problems while it is on air.</p>
              <p className="actions"><Link className="btn light" href="/live-production">{shown(liveOffer) ? "Live Production Services" : "Live production"}</Link><Link className="btn line" href={`/work/${live.slug}#behind-the-broadcast`}>Behind the Broadcast: 2020 to 2026</Link></p>
            </div>
          </article>
          <Confirm todo={live.todo} />
          <SignalPath />
        </div>
      </section>

      <section className="pad" id="work" aria-labelledby="work-h">
        <div className="w">
          <h2 id="work-h">Work</h2>
          <p className="sub">Websites for Brooklyn College Athletics, Brooklyn businesses and a club, software used on Brooklyn College basketball broadcasts, a team-built AI finance app and a Java plugin accepted into the RuneLite Plugin Hub.</p>
          {sets.map((g) => g.items.length > 0 && (
            <div className="work-set" key={g.name}>
              <h3>{g.name}</h3>
              <div className="cards">{g.items.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
            </div>
          ))}
          <p className="actions"><Link className="btn" href="/websites">Website & Software Services</Link><Link className="btn" href="/live-production">Live production</Link></p>
        </div>
      </section>

      <section className="pad tint" id="experience" aria-labelledby="exp-h">
        <div className="w split">
          <div>
            <h2 id="exp-h">Experience</h2>
            <p className="sub"><b>{bc.roles[0].title}</b>, {bc.short}, with the department since June 2022.</p>
            <p className="sub">{career.positioning} {bc.summary}</p>
            <p className="actions"><Link className="btn" href="/experience">View Professional Experience</Link></p>
          </div>
          <div>
            <h3 className="small-h">Skills</h3>
            <ul className="rows skills">{skills.map(([k, v]) => <li key={k}><b>{k}</b><p>{v}</p></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="pad" id="contact" aria-labelledby="contact-h">
        <div className="w split">
          <div>
            <h2 id="contact-h">Contact</h2>
            <p className="sub">A role, a website or an event to stream. Tell me what you need and I will reply by email.</p>
            <p className="big"><a href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="big"><a href={site.phoneHref}>{site.phone}</a></p>
          </div>
          <Contact />
        </div>
      </section>
    </>
  );
}
