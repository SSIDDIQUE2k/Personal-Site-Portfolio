import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { Menu } from "@/components/Menu";
import { shown, site } from "@/lib/content";
import "./globals.css";

// Archivo (SIL Open Font License), cut down to the two styles the site uses.
const type = localFont({ src: "../fonts/archivo-text.woff2", weight: "400 800", variable: "--type", display: "swap", preload: false });
const display = localFont({ src: "../fonts/archivo-display.woff2", weight: "800", variable: "--display", display: "swap" });
const title = `${site.name} (${site.brand}) | Technical Producer, Web & Software Developer, Brooklyn`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name} (${site.brand})` },
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: { type: "website", siteName: `${site.name} (${site.brand})`, locale: "en_US", images: [{ url: "/og.png", width: 1200, height: 630, alt: `${site.name}: I put games on air and businesses online.` }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};
export const viewport: Viewport = { themeColor: "#0f3b30", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Person", "@id": `${site.url}/#person`, name: site.name, alternateName: site.brand, url: site.url, image: `${site.url}/og.png`, jobTitle: site.role, email: `mailto:${site.email}`, sameAs: [site.github, ...(shown(site.linkedin) ? [site.linkedin.href] : [])], address: { "@type": "PostalAddress", addressLocality: "Brooklyn", addressRegion: "NY", addressCountry: "US" } },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: `${site.name} (${site.brand})`, publisher: { "@id": `${site.url}/#person` } },
  ],
};

const nav = [["Experience", "/experience"], ["Websites", "/websites"], ["Live production", "/live-production"], ["Work", "/#work"], ["Contact", "/#contact"]];
// "js" lets the phone menu hide its links only when the script that opens it can run.
// "motion" enables the one entrance (the lower-third), only for people who have not asked for less motion.
const boot = `document.documentElement.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${type.variable} ${display.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a className="skip" href="#main">Skip to content</a>
        <header className="bar">
          <div className="w">
            <Link className="brand" href="/">
              <span>{site.brand}</span>
              <small>{site.name}</small>
            </Link>
            <Menu items={nav} />
          </div>
        </header>
        <main id="main" tabIndex={-1}>{children}</main>
        <footer>
          <div className="w">
            <p><b>{site.name}</b> ({site.brand}), Brooklyn, New York</p>
            <p>
              <a href={`mailto:${site.email}`}>{site.email}</a> <a href={site.phoneHref}>{site.phone}</a> {shown(site.linkedin) && <><a href={site.linkedin.href}>LinkedIn</a> </>}<a href={site.github}>GitHub</a> <Link href="/resume">Printable resume</Link>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
