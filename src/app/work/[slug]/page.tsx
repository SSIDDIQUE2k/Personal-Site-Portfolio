import type { Metadata } from "next";
import Image from "next/image";
import DemoVideo from "@/components/DemoVideo";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CoachDemo } from "@/components/CoachDemo";
import { Confirm } from "@/components/Confirm";
import { BehindTheBroadcast } from "@/components/BehindTheBroadcast";
import { projects } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: `${p.title} case study`, description: p.summary, alternates: { canonical: `/work/${slug}` }, openGraph: { title: p.title, description: p.summary, url: `/work/${slug}`, images: ["/og.png"] } };
}

const List = ({ items }: { items: readonly string[] }) => <ul className="dots">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];
  if (!p) notFound();
  const next = projects[(i + 1) % projects.length];
  return (
    <article className="case">
      <header className="top">
        <div className="w">
          <p>{p.kind}</p>
          <h1>{p.title}</h1>
          <p className="sub">{p.overview}</p>
          {p.links.length > 0 && <p className="actions">{p.links.map((l) => <a key={l.href} className="btn light" href={l.href} target="_blank" rel="noopener">{l.label}</a>)}</p>}
        </div>
      </header>
      {p.group === "production" && <BehindTheBroadcast />}
      {p.video && <figure className="reel w pad-s">{p.video.demo ? <DemoVideo src={p.video.src} poster={p.video.poster} label={p.title + " demo"} /> : <video controls preload="none" playsInline poster={p.video.poster} src={p.video.src} />}<figcaption>{p.video.caption}</figcaption></figure>}
      {p.slug === "osrs-coach" && <div className="w pad-s"><CoachDemo /></div>}
      <div className="w split pad">
        <div className="text">
          {p.background && <><h2>Why I built it</h2>{p.background.map((t) => <p key={t}>{t}</p>)}</>}
          {p.challenge && <><h2>The challenge</h2><p>{p.challenge}</p></>}
          {p.role && p.role.length > 0 && <><h2>My responsibilities</h2><List items={p.role} /></>}
          {p.features && <><h2>What it does</h2><List items={p.features} /></>}
          {p.aiNote && <><h2>Development approach</h2><p>{p.aiNote}</p></>}
          {p.process && <><h2>How it was built</h2><List items={p.process} /></>}
          {p.fixes && <><h2>Problems and fixes</h2><ul className="fixes">{p.fixes.map((f) => <li key={f.problem}><p><strong>Problem:</strong> {f.problem}</p><p><strong>Fix:</strong> {f.fix}</p><p><strong>Result:</strong> {f.result}</p></li>)}</ul></>}
          {p.dropped && <><h2>What I dropped</h2><List items={p.dropped} /></>}
          <h2>The solution</h2><p>{p.solution}</p>
          <h2>Outcome</h2><List items={p.outcomes} />
          <h2>Technologies</h2><p>{p.tech.join(", ")}</p>
          {p.note && <p className="note">{p.note}</p>}
          <Confirm todo={p.todo} />
        </div>
        <div className="shots">
          <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.w} height={p.cover.h} priority sizes="(max-width:760px) 92vw, 45vw" className={p.cover.w < 400 ? "narrow" : undefined} />
          {p.phone && <Image src={p.phone.src} alt={p.phone.alt} width={p.phone.w} height={p.phone.h} sizes="260px" className="narrow" />}
          {p.gallery?.map((g) => <Image key={g.src} src={g.src} alt={g.alt} width={g.w} height={g.h} sizes="(max-width:760px) 92vw, 45vw" />)}
        </div>
      </div>
      {p.redesigns && (
        <section className="w pad redesigns" aria-labelledby="ba">
          <h2 id="ba">Before and after</h2>
          {p.redesigns.map((r) => (
            <div key={r.page} className="pair">
              <h3>{r.page} <span className={r.live ? "tag on" : "tag"}>{r.live ? "Published" : "Ready, not yet published"}</span></h3>
              <div className="ba">
                {[["before", r.before, r.beforeLabel], ["after", r.after, r.afterLabel]].map(([k, s, l]) => {
                  const sh = s as typeof r.before;
                  return <figure key={k as string}><Image src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} sizes="(max-width:760px) 92vw, 45vw" /><figcaption>{l as string}</figcaption></figure>;
                })}
              </div>
            </div>
          ))}
        </section>
      )}
      <nav className="w next" aria-label="More work">{p.group === "production" || p.group === "broadcast" ? <Link href="/live-production">Live production</Link> : p.group === "web" ? <Link href="/websites">Website & Software Services</Link> : <Link href="/#work">All work</Link>}<Link href={`/work/${next.slug}`}>Next: {next.title}</Link></nav>
    </article>
  );
}
