import type { Metadata } from "next";
import { Confirm } from "@/components/Confirm";
import { Contact } from "@/components/Contact";
import { ProjectCard } from "@/components/ProjectCard";
import { Testimonials } from "@/components/Testimonials";
import { projects, shown, site, webProcess, webServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Website and software services",
  description: `Websites, redesigns and web tools for small businesses in Brooklyn, built by ${site.name} (${site.brand}) and quoted per project.`,
  alternates: { canonical: "/websites" },
};

export default function Websites() {
  const work = projects.filter((p) => p.group === "web");
  return (
    <>
      <header className="top">
        <div className="w">
          <p>Website & Software Services</p>
          <h1>Websites and web tools for small businesses.</h1>
          <p className="sub">You work with me directly, from the first call to launch. Every project is quoted after we talk, because the price depends on pages, features and timeline.</p>
          <p className="actions"><a className="btn light" href="#quote">Ask for a quote</a></p>
        </div>
      </header>

      <section className="pad" aria-labelledby="svc-h">
        <div className="w">
          <h2 id="svc-h">What I build</h2>
          <ul className="tiles">{webServices.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ul>
        </div>
      </section>

      {shown(webProcess) && (
        <section className="pad tint" aria-labelledby="how-h">
          <div className="w">
            <h2 id="how-h">How a project runs</h2>
            <ol className="steps">{webProcess.steps.map((s) => <li key={s.name}><h3>{s.name}</h3><p>{s.text}</p></li>)}</ol>
            <Confirm pending={webProcess.pending} />
          </div>
        </section>
      )}

      <section className="pad" aria-labelledby="work-h">
        <div className="w">
          <h2 id="work-h">Website work</h2>
          <div className="cards">{work.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
          <Confirm todo="No client quotes yet. Ask David and N&C for one line each, with permission to publish; nothing will be written for them." />
        </div>
      </section>

      <Testimonials page="websites" />

      <section className="pad tint" id="quote" aria-labelledby="quote-h">
        <div className="w split">
          <div>
            <h2 id="quote-h">Ask for a quote</h2>
            <p className="sub">Say what the business does and what the site needs to do. A link to your current site helps.</p>
          </div>
          <Contact topic="Website or software project" />
        </div>
      </section>
    </>
  );
}
