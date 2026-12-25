import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import Link from "next/link";
import { Motion } from "@/components/Motion";
import { site } from "@/lib/content";
import "./globals.css";

const head = Bricolage_Grotesque({ subsets: ["latin"], weight: "800", variable: "--head", display: "swap" });
const text = Figtree({ subsets: ["latin"], weight: ["400", "600"], variable: "--text", display: "swap" });
const title = `${site.name} | ${site.role}, Brooklyn`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: { type: "website", siteName: site.brand, locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: I put games on air and businesses online.` }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#14463a", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, alternateName: site.brand, url: site.url, image: `${site.url}/og.png`, jobTitle: site.role, email: `mailto:${site.email}`, sameAs: [site.github], address: { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" } },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.brand, publisher: { "@id": `${site.url}/#person` } },
  ],
};

const nav = [["Work", "/#work"], ["About", "/#about"], ["Experience", "/#experience"], ["Services", "/#services"], ["Resume", "/resume"], ["Contact", "/#contact"]];
// Runs before paint so motion never flashes on for someone who paused it.
const motion = `try{if(localStorage.getItem('motion')!=='off')document.documentElement.classList.add('motion')}catch(e){document.documentElement.classList.add('motion')}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${head.variable} ${text.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: motion }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">Skip to content</a>
        <header className="bar">
          <nav className="w" aria-label="Main">
            <Link className="brand" href="/">{site.brand}</Link>
            {nav.map(([l, h]) => <Link key={h} href={h}>{l}</Link>)}
          </nav>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>
          <div className="w">
            <p>© {new Date().getFullYear()} {site.name} ({site.brand}), Brooklyn, New York</p>
            <p><a href={`mailto:${site.email}`}>{site.email}</a> <a href={site.phoneHref}>{site.phone}</a> <a href={site.github}>GitHub</a></p>
          </div>
        </footer>
        <Motion />
      </body>
    </html>
  );
}
