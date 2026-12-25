import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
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

const List = ({ items }: { items: string[] }) => <ul className="dots">{items.map((i) => <li key={i}>{i}</li>)}</ul>;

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
          <p className="actions">{p.links.map((l) => <a key={l.href} className="btn light" href={l.href} target="_blank" rel="noopener">{l.label}</a>)}</p>
        </div>
      </header>
      <div className="w split pad">
        <div className="text">
          {p.challenge && <><h2>The challenge</h2><p>{p.challenge}</p></>}
          <h2>My responsibilities</h2><List items={p.role} />
          {p.process && <><h2>How it was built</h2><List items={p.process} /></>}
          <h2>The solution</h2><p>{p.solution}</p>
          <h2>Outcome</h2><List items={p.outcomes} />
          <h2>Technologies</h2><p>{p.tech.join(", ")}</p>
          {p.note && <p className="note">{p.note}</p>}
        </div>
        <div className="shots">
          <Image src={p.cover.src} alt={p.cover.alt} width={p.cover.w} height={p.cover.h} priority sizes="(max-width:760px) 92vw, 45vw" className={p.cover.w < 400 ? "narrow" : undefined} />
          {p.phone && <Image src={p.phone.src} alt={p.phone.alt} width={p.phone.w} height={p.phone.h} sizes="260px" className="narrow" />}
        </div>
      </div>
      <nav className="w next" aria-label="More work"><Link href="/#work">All work</Link><Link href={`/work/${next.slug}`}>Next: {next.title}</Link></nav>
    </article>
  );
}
