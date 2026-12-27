import type { Metadata } from "next";
import Link from "next/link";
import { Confirm } from "@/components/Confirm";
import { Contact } from "@/components/Contact";
import { Footage } from "@/components/Footage";
import { BehindTheBroadcast } from "@/components/BehindTheBroadcast";
import { Testimonials } from "@/components/Testimonials";
import { footage, LIVE_TOPIC, liveOffer, liveServices, projects, shown, site } from "@/lib/content";
import { ProjectCard } from "@/components/ProjectCard";

const offer = shown(liveOffer);

export const metadata: Metadata = {
  title: offer ? "Live production services" : "Live production",
  description: offer
    ? `Livestream production for games and events in New York by ${site.name} (${site.brand}): switching, audio, graphics and streaming, quoted per event.`
    : `${site.name} produces more than 60 live sports broadcasts a year for Brooklyn College Athletics: switching, audio, graphics and streaming.`,
  alternates: { canonical: "/live-production" },
};

export default function LiveProduction() {
    return (
    <>
      <header className="top dark-top">
        <div className="w">
          <p>{offer ? "Live Production Services" : "Live production"} <span className="tally inline">On air</span></p>
          <h1>{offer ? "Your game or event, streamed live." : "Live sports broadcasts, produced end to end."}</h1>
          <p className="sub">I produce more than 60 live sports broadcasts a year for Brooklyn College Athletics, usually as the only operator.{offer ? ` ${liveOffer.intro}` : ""}</p>
          <p className="actions">{offer ? <a className="btn light" href="#book">Ask about your event</a> : <Link className="btn light" href="/#contact">Get in touch</Link>}</p>
          <Confirm pending={liveOffer.pending} />
        </div>
      </header>

      <section className="pad" aria-labelledby="do-h">
        <div className="w">
          <h2 id="do-h">{offer ? "What I handle" : "What I do on a broadcast"}</h2>
          <ul className="tiles five">{liveServices.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ul>
        </div>
      </section>

      <BehindTheBroadcast />
      <section className="pad" aria-labelledby="tools-h">
        <div className="w">
          <h2 id="tools-h">Broadcast software I built</h2>
          <p className="sub">Tools I made for Brooklyn College basketball broadcasts, all used on air.</p>
          <div className="cards">{projects.filter((p) => p.group === "broadcast").map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
        </div>
      </section>
      <section className="pad" aria-labelledby="footage-h" hidden={footage.length === 0}>
        <div className="w">
          <h2 id="footage-h">More footage</h2>
          <Footage />
        </div>
      </section>
      <div className="w"><Confirm todo={footage.length === 0 ? "Optional: add your own clips (with permission) to `footage` in content.ts, and a photo at the switcher." : undefined} /></div>

      <Testimonials page="live-production" />

      {offer && (
        <>
          <section className="pad" aria-labelledby="ev-h">
            <div className="w split">
              <div>
                <h2 id="ev-h">Events</h2>
                <ul className="dots big-list">{liveOffer.events.map((e) => <li key={e}>{e}</li>)}</ul>
              </div>
              <div>
                <h2>Equipment</h2>
                <p className="sub">{liveOffer.equipment}</p>
              </div>
            </div>
          </section>

          <section className="pad tint" aria-labelledby="steps-h">
            <div className="w">
              <h2 id="steps-h">How booking works</h2>
              <ol className="steps">{liveOffer.steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol>
              <p className="sub">Every event is quoted on its own, because cameras, venue and internet differ.</p>
            </div>
          </section>

          <section className="pad" id="book" aria-labelledby="book-h">
            <div className="w split">
              <div>
                <h2 id="book-h">Ask about your event</h2>
                <p className="sub">Tell me the date, the venue and where it should stream. I will reply by email.</p>
              </div>
              <Contact topic={LIVE_TOPIC} event />
            </div>
          </section>
        </>
      )}
    </>
  );
}
