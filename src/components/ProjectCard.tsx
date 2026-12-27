import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/content";

// One card per project: the screenshot is the proof, so it is large and links to the case.
export function ProjectCard({ p }: { p: Project }) {
  return (
    <article className={`card${!p.thumb && p.cover.w < 400 ? " tall" : ""}`}>
      <Link className="pic" href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true">
        <Image src={(p.thumb ?? p.cover).src} alt="" width={(p.thumb ?? p.cover).w} height={(p.thumb ?? p.cover).h} sizes="(max-width:860px) 92vw, 45vw" />
      </Link>
      <p className="kind">{p.kind}</p>
      <h3><Link href={`/work/${p.slug}`}>{p.title}</Link></h3>
      <p>{p.summary}</p>
    </article>
  );
}
