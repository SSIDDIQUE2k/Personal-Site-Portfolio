// All site copy lives here. Edit this file to update text, projects and services.
export const site = {
  brand: "SSIDDIQUE2K",
  name: "Shazib Siddique",
  role: "Technical Producer & Web Developer",
  url: "https://www.ssiddique2k.com",
  description:
    "Shazib Siddique (SSIDDIQUE2K) is a technical producer and web developer in Brooklyn, New York: live sports broadcast production and business websites.",
  email: "siddiqueshazib5@gmail.com",
  phone: "(646) 801-0626",
  phoneHref: "tel:+16468010626",
  github: "https://github.com/SSIDDIQUE2k",
  youtube: "https://www.youtube.com/@brooklyncollegebulldogs",
};

export type Shot = { src: string; alt: string; w: number; h: number };
export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  cover: Shot;
  phone?: Shot;
  overview: string;
  challenge?: string;
  role: string[];
  tech: string[];
  process?: string[];
  solution: string;
  outcomes: string[];
  note?: string;
  links: { label: string; href: string }[];
};

const shot = (file: string, alt: string, w: number, h: number): Shot => ({ src: `/work/${file}.jpg`, alt, w, h });

export const projects: Project[] = [
  {
    slug: "athletics-broadcasts",
    title: "Brooklyn College Athletics broadcasts",
    kind: "Technical production",
    summary: "Audio, technical producing, switching and streaming support for college sports.",
    cover: shot("broadcast", "Shazib Siddique on the Brooklyn College field at night", 1100, 1375),
    overview: "Live game broadcasts for the Brooklyn College Bulldogs athletics program.",
    challenge: "A live game happens once. Audio, picture or stream problems have to be found and fixed while it is on air.",
    role: ["Audio", "Technical producing", "Production switcher", "Communication with the FloSports team", "Troubleshooting"],
    tech: ["vMix", "OBS Studio", "FloSports", "Hudl Focus"],
    solution: "Games are produced and streamed live, with past games on the program's YouTube channel.",
    outcomes: ["I produce more than 60 live events a year."],
    note: "The broadcasts and the channel belong to Brooklyn College Athletics and are a team effort. The list above is my part.",
    links: [{ label: "Bulldogs channel on YouTube", href: site.youtube }],
  },
  {
    slug: "david-and-sons-barbershop",
    title: "David & Sons Barbershop",
    kind: "Business website",
    summary: "A barbershop site with services, prices, reviews and online booking.",
    cover: shot("david", "David & Sons Barbershop home page", 981, 1576),
    phone: shot("david-phone", "David & Sons Barbershop on a phone", 378, 2100),
    overview: "A one-page website for a family barbershop on Cortelyou Road in Brooklyn.",
    challenge: "Customers need to see services and prices, read reviews and book a chair from a phone.",
    role: ["Rebuilt the website", "Connected Booksy booking", "Added customer reviews", "Deployed it"],
    tech: ["HTML", "CSS", "JavaScript", "Booksy", "Featurable reviews", "Cloudflare Pages", "GitHub"],
    process: ["Rebuilt the site in plain HTML, CSS and JavaScript with no build step.", "Matched services and prices to the shop's Booksy listing.", "Set up automatic deployment from GitHub."],
    solution: "A fast, simple site the shop can point customers to, with booking one tap away.",
    outcomes: ["The site is live."],
    links: [{ label: "Open the live site", href: "https://david-and-sons-barbershop.pages.dev" }],
  },
  {
    slug: "nc-reset-remodeling",
    title: "N&C Reset Remodeling",
    kind: "Business website",
    summary: "A multi-page site for a commercial remodeling and retail services company.",
    cover: shot("nc", "N&C Reset Remodeling home page", 1000, 2292),
    phone: shot("nc-phone", "N&C Reset Remodeling on a phone", 390, 2600),
    overview: "A company website for N & C Reset Remodeling Corp in Brooklyn, with home, about, services, careers and contact pages.",
    role: ["Built the site (credited in its footer as SSIDDIQUE2k)"],
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    solution: "Visitors can learn what the company does, request a quote or apply to join the team.",
    outcomes: ["The site is live on the company's own domain."],
    links: [{ label: "Open the live site", href: "https://www.ncresetremodeling.com" }],
  },
  {
    slug: "cyblime-cycling-club",
    title: "Cyblime Cycling Club",
    kind: "Website with interactive features",
    summary: "A Brooklyn cycling club site with a lap widget, a Strava club link and a ride card tool.",
    cover: shot("cyblime", "Cyblime Cycling Club home page", 1000, 1382),
    phone: shot("cyblime-phone", "Cyblime Cycling Club on a phone", 390, 1790),
    overview: "A website for a Brooklyn cycling club that welcomes riders of every level.",
    role: ["Website development"],
    tech: ["HTML", "CSS", "JavaScript", "Strava", "Railway"],
    solution: "A lap widget you can drag or drive from the keyboard, a link to the club's Strava page and a ride card built from a rider's own Strava data in their browser.",
    outcomes: ["The site is live."],
    links: [{ label: "Open the live site", href: "https://web-production-abb25.up.railway.app" }],
  },
  {
    slug: "osrs-coach",
    title: "OSRS Coach",
    kind: "Software engineering",
    summary: "A RuneLite plugin that reads your game account and suggests one clear next step.",
    cover: shot("osrs", "OSRS Coach sidebar panel in mock mode", 242, 820),
    overview: "A sidebar plugin for the RuneLite game client that gives beginner-friendly advice with source links. It never plays the game for you.",
    challenge: "New players get long, conflicting guides. They need one next step that fits their own account, without giving up their privacy.",
    role: ["Designed and built the plugin"],
    tech: ["Java", "RuneLite API", "Gradle", "Anthropic and OpenAI-compatible APIs", "OSRS Wiki API"],
    process: ["Every kind of account data sent to the AI can be switched off, and bank data is off by default.", "Retrieved web pages are treated as reference data, not instructions.", "The lookup loop is capped, and missing data is reported as unavailable, never as zero."],
    solution: "Answers give the step, the reason, what to bring, how to start and sources, with a clearly labeled mock mode for trying it without an API key.",
    outcomes: ["The repository documents 44 automated tests."],
    note: "The README notes it has not yet been verified against a logged-in game account.",
    links: [{ label: "Read the code on GitHub", href: "https://github.com/SSIDDIQUE2k/-osrs-coach" }],
  },
];

export const services = [
  ["Business websites", "Customers can find you, see what you offer and get in touch, on any phone."],
  ["Website modernization", "An old or broken site is rebuilt so it looks current and is easy to change."],
  ["Custom web applications", "A tool shaped around how your business works, not the other way round."],
  ["Software solutions", "A focused program for a problem that off-the-shelf products handle badly."],
  ["Workflow automation", "Repeated copy-and-paste work runs by itself, so your time goes to customers."],
  ["Technical consulting", "A plain answer on what to build, buy or skip before you spend money."],
  ["Maintenance and deployment", "Your site gets published, updated and fixed by someone who knows it."],
];

export const experience = [
  {
    when: "June 2022 to now",
    title: "Sports Information Assistant",
    org: "Brooklyn College Athletics",
    points: ["Live sports broadcasts: audio, technical producing, production switcher, FloSports communication and troubleshooting.", "The athletics website and web tools, including sponsor ads.", "Purchasing and vendor coordination for athletics.", "Appointed to this title in 2026, after earlier roles in recreation, game crew and rentals."],
  },
  { when: "2025", title: "Software engineering intern", org: "PartnerLinQ", points: [] },
  { when: "2024", title: "Office Technology Assistant", org: "People's Daycare & Elementary School", points: [] },
  { when: "2023 to now", title: "Accounting operations support", org: "Accounting Standards Inc.", points: [] },
];

export const education = [
  ["BBA in Economics", "Brooklyn College, May 2024"],
  ["AWS Certified Cloud Practitioner", "Amazon Web Services, 2025"],
  ["AWS re/Start Graduate Certificate", "Per Scholas, 2025"],
  ["Operating Systems and Networking Foundations", "Cisco Networking Academy, 2025"],
  ["Software Engineering Certificate", "General Assembly, 2024"],
];

export const skills = [
  ["Broadcast and media", "vMix, OBS Studio, Hudl Focus, FloSports, Videon, NDI, SDI, audio, switching"],
  ["Web and software", "JavaScript, React, Next.js, HTML, CSS, Python, Java"],
  ["Cloud and deployment", "AWS, Cloudflare Pages, Vercel, Railway, Git and GitHub"],
  ["Business and operations", "Sidearm CMS, purchasing and vendor coordination, Excel, Google Workspace"],
];
