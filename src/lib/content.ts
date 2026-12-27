// All site copy lives here. Edit this file to update text, projects and services.
//
// See "Verification" below: unconfirmed claims are left out of normal builds.

export const site = {
  brand: "SSIDDIQUE2K",
  name: "Shazib Siddique",
  role: "Technical Producer, Web & Software Developer",
  url: "https://www.ssiddique2k.com",
  description:
    "Shazib Siddique (SSIDDIQUE2K) is a technical producer and web and software developer in Brooklyn, New York: live sports and event production, business websites and software, and business operations.",
  email: "siddiqueshazib5@gmail.com",
  phone: "(646) 801-0626",
  phoneHref: "tel:+16468010626",
  github: "https://github.com/SSIDDIQUE2k",
  emailTodo: "Your resumes have used both siddiqueshazib4@gmail.com and siddiqueshazib5@gmail.com. Confirm which one you check.",
  linkedin: { href: "https://www.linkedin.com/in/shazibsiddique", pending: undefined as string | undefined },
  youtube: "https://www.youtube.com/@brooklyncollegebulldogs",
};

// The three paths from the homepage. Order matters: it is the order shown.
export const doors = [
  { label: "View Professional Experience", href: "/experience", text: "Operations, procurement, technology and broadcast production at Brooklyn College Athletics." },
  { label: "Website & Software Services", href: "/websites", text: "Websites and web tools for small businesses, quoted per project." },
  { label: "Live Production Services", href: "/live-production", text: "Live sports and event broadcasts: switching, audio, graphics and streaming." },
];

export type Shot = { src: string; alt: string; w: number; h: number };
export type Project = {
  slug: string;
  title: string;
  kind: string;
  summary: string;
  group: "production" | "web" | "broadcast" | "software";
  cover: Shot;
  phone?: Shot;
  overview: string;
  challenge?: string;
  background?: readonly string[];
  aiNote?: string;
  dropped?: readonly string[];
  fixes?: readonly { problem: string; fix: string; result: string }[];
  role?: string[];
  features?: readonly string[];
  tech: string[];
  process?: string[];
  solution: string;
  outcomes: string[];
  note?: string;
  todo?: string;
  links: { label: string; href: string }[];
  gallery?: Shot[];
  /** 4:3 image for the project card when the cover does not crop well. */
  thumb?: Shot;
  /** Shorter line for the one-page resume. */
  resumeLine?: string;
  /** Leave off the one-page resume (covered by another project's line). */
  hideOnResume?: boolean;
  /** Before-and-after pairs; `live` says whether the redesign is published. */
  redesigns?: { page: string; live: boolean; before: Shot; after: Shot; beforeLabel: string; afterLabel: string }[];
  /** Work done as an employee; listed under that job on the resume rather than as a project. */
  employer?: boolean;
  /** A clip in /public, e.g. { src: "/work/reel.mp4", poster: "/work/reel.jpg", caption: "..." }. Shown only when set. */
  video?: { src: string; poster: string; caption: string; demo?: boolean };
};

const shot = (file: string, alt: string, w: number, h: number): Shot => ({ src: `/work/${file}.jpg`, alt, w, h });

export const projects: Project[] = [
  {
    slug: "athletics-broadcasts",
    title: "Brooklyn College Athletics broadcasts",
    kind: "Live production",
    group: "production",
    summary: "More than 60 live events a year for the Brooklyn College Bulldogs: switching, audio, graphics and the stream.",
    cover: shot("broadcast", "Shazib Siddique on the Brooklyn College field at night", 1100, 1375),
    overview: "Live game broadcasts for the Brooklyn College Bulldogs athletics program.",
    challenge: "A live game happens once. Picture, sound, scoreboard and stream all have to work, and problems have to be found and fixed while the game is on air.",
    role: [
      "Operating the broadcast, usually alone: cameras in, switching, audio, graphics and the stream out",
      "Building productions in vMix and OBS Studio",
      "Bringing in a scoreboard camera over SDI and keeping it in sync with the main Hudl camera",
      "Streaming games through FloSports and FloCollege since 2026",
      "Finding and fixing faults during live games",
    ],
    tech: ["vMix", "OBS Studio", "Hudl Focus", "FloSports", "SDI", "Blackmagic converters"],
    solution: "Games are produced and streamed live, with past games on the program's YouTube channel.",
    outcomes: ["More than 60 live events a year."],
    note: "The broadcasts and the channel belong to Brooklyn College Athletics. The list above is my part.",
    todo: "Replace the selfie with a photo at the switcher or a still from a broadcast, and add a 30 to 60 second clip you are allowed to show.",
    links: [{ label: "Bulldogs channel on YouTube", href: site.youtube }],
  },
  {
    slug: "athletics-website",
    title: "Brooklyn College Athletics website",
    kind: "Web operations at Brooklyn College",
    employer: true,
    group: "web",
    summary: "Redesigns of the department's pages: Recreation Center, Intramurals and Athletic History are live, and five more are built and ready.",
    cover: shot("bc-recreation", "Brooklyn College Recreation Center page with facility hours", 1000, 1171),
    overview: "I redesign pages on the Brooklyn College Athletics site, which runs on the SIDEARM Sports CMS. Each page is built in HTML, CSS and JavaScript to work inside the CMS editor, and I keep the published ones up to date.",
    challenge: "The CMS editor allows no gradients or shadows and re-writes markup it does not expect, which can break scripts saved through its visual toolbar. Some pages also had to be updated by staff without touching code.",
    role: [
      "Redesign the department's pages to work within the CMS editor's limits: solid colors, no shadows, edits through source view",
      "Keep Recreation Center hours, the pool schedule and closure dates current through the year",
      "Publish and maintain the pages",
      "Diagnose problems on the live pages and get them fixed, from a closures table that would not render to scripts the editor was corrupting",
    ],
    features: [
      "Recreation Center (live): hours for every facility, the pool lane schedule, and holiday and closure dates",
      "Intramurals (live): league schedule, how-to-join steps and the Instagram feed, with a manual bracket in place of a blocked IMLeagues embed",
      "Athletic History (live): a hub page and sport-by-sport pages driven by an admin table staff can edit without code, with a photo lightbox",
      "Ready to publish: Facility Rentals, Hall of Fame, Athletic Training, Compliance and Membership Fees",
    ],
    aiNote: "Code on some pages is my own; on others it was generated using AI tools under my direction.",
    tech: ["HTML", "CSS", "JavaScript", "SIDEARM Sports CMS", "MutationObserver", "Elfsight"],
    process: [
      "Pages go in through the editor's source view so the CMS does not corrupt the markup.",
      "Script patterns were rewritten so the editor's re-serialization cannot break them.",
      "A closures table that depended on JavaScript and failed to show on the live page was rebuilt as plain HTML and CSS.",
      "The Instagram widget was fixed by moving its script into the page head.",
    ],
    solution: "Visitors get current hours, closures, schedules, rental terms and the program's history without calling the office, and staff can update parts of it without code.",
    outcomes: ["Recreation Center, Intramurals and Athletic History are live on brooklyncollegeathletics.com (checked December 26, 2026).", "Five more redesigns are built and ready to publish."],
    note: "The site belongs to Brooklyn College Athletics. These pages are my work within it.",
    links: [
      { label: "Recreation Center", href: "https://www.brooklyncollegeathletics.com/sports/2007/5/23/recsched.aspx" },
      { label: "Intramurals", href: "https://www.brooklyncollegeathletics.com/sports/2007/5/23/intramurals.aspx" },
      { label: "Athletic History", href: "https://www.brooklyncollegeathletics.com/sports/2007/3/11/Athletics%20History.aspx" },
      { label: "Facility Rentals", href: "https://www.brooklyncollegeathletics.com/sports/2017/6/29/facility-rentals.aspx" },
    ],
    redesigns: [
      { page: "Recreation Center", live: true, beforeLabel: "Earlier version", afterLabel: "Live now", before: shot("bc-rec-before", "Recreation Center page, earlier version", 720, 646), after: shot("bc-rec-after", "Recreation Center page, live now", 720, 646) },
      { page: "Facility Rentals", live: false, beforeLabel: "Live now", afterLabel: "My redesign", before: shot("bc-rental-before", "Facility Rentals page, live now", 720, 646), after: shot("bc-rental-after", "Facility Rentals page, my redesign", 720, 646) },
      { page: "Hall of Fame", live: false, beforeLabel: "Live now", afterLabel: "My redesign", before: shot("bc-hof-before", "Hall of Fame page, live now", 720, 646), after: shot("bc-hof-after", "Hall of Fame page, my redesign", 720, 646) },
      { page: "Athletic Training", live: false, beforeLabel: "Live now", afterLabel: "My redesign", before: shot("bc-at-before", "Athletic Training page, live now", 720, 646), after: shot("bc-at-after", "Athletic Training page, my redesign", 720, 646) },
      { page: "Compliance", live: false, beforeLabel: "Live now", afterLabel: "My redesign", before: shot("bc-comp-before", "Compliance page, live now", 720, 646), after: shot("bc-comp-after", "Compliance page, my redesign", 720, 646) },
      { page: "Membership Fees", live: false, beforeLabel: "Live now", afterLabel: "My redesign", before: shot("bc-fees-before", "Membership Fees page, live now", 720, 646), after: shot("bc-fees-after", "Membership Fees page, my redesign", 720, 646) },
    ],
    gallery: [
      shot("bc-intramurals", "Brooklyn College Intramurals page", 1000, 1171),
      shot("bc-history", "Brooklyn College Athletic History hub page", 1000, 1171),
    ],
  },
  {
    slug: "basketball-scoreboard-overlay",
    thumb: shot("scorebug-card", "Brooklyn College scoreboard overlay states", 1000, 750),
    title: "Basketball scoreboard overlay",
    kind: "Broadcast graphics for Brooklyn College",
    group: "broadcast",
    employer: true,
    video: { src: "/work/demo-overlay.mp4", poster: "/work/demo-overlay.jpg", caption: "Demo, 24 seconds, no sound: the overlay running on mock game data in a browser test page. Clock, a three-pointer, the bonus, a timeout, the popup bar, then the final.", demo: true },
    summary: "A redesigned on-screen basketball scoreboard for Hudl Production Truck, in Brooklyn College colors, that keeps every live data connection of the original.",
    cover: shot("scorebug-card", "Brooklyn College basketball scoreboard overlay: timeout banner, three-point animation and standard bar", 1000, 750),
    overview: "A lower-third scoreboard overlay for basketball broadcasts in Hudl Production Truck. It replaces the stock design with a Brooklyn College look while keeping every data binding, form option and control-panel call of the original package.",
    challenge: "The stock overlay looked dated, and any redesign had to keep working with Production Truck's live data and control panel during games.",
    role: [
      "Defined the redesign: Brooklyn College maroon and gold, team-colored panels and the indicators the crew needed",
      "Required every Production Truck data connection to keep working, so the crew's workflow didn't change",
      "Supplied the stock package and our score bug as the starting point",
      "Tested each version and put it on air",
    ],
    features: [
      "Maroon and gold theme with team-colored panels and fouls, bonus, possession and timeout indicators",
      "Three-point animation, half and final states, and a neutral theme for other events",
      "Options form so the crew can switch logos, the network mark and team name style without code",
      "Checked against mock game data in a browser test page before import",
    ],
    aiNote: "The code was generated using AI tools under my direction.",
    tech: ["HTML", "CSS", "JavaScript", "Hudl Production Truck", "Playwright"],
    process: [
      "Kept the original package's data bindings and bridge calls so nothing breaks in the control panel.",
      "Scores use fixed-width cells, so 0, 48, 99 and 105 all render without the bar shifting.",
      "Turned-off cells collapse and the bar re-centers, from 810 to 1110 pixels wide.",
      "Bundled its own font, with no external scripts, images or APIs.",
    ],
    solution: "A scoreboard that matches the program's colors and reads clearly at a glance, imported into Production Truck and used on game broadcasts.",
    outcomes: ["Used on air in Brooklyn College basketball broadcasts.", "Tested against mock game data first, including overtime, timeouts, half and final."],
    links: [],
    gallery: [
      shot("scorebug-popup", "Scoreboard with FloSports mark and a timeout banner", 1000, 133),
      shot("scorebug-three", "Three-point animation over the home team", 1000, 133),
      shot("scorebug-final", "Scoreboard showing the final score", 1000, 133),
    ],
  },
  {
    slug: "scoreboard-ocr",
    title: "Scoreboard OCR for vMix",
    kind: "Live broadcast automation",
    group: "broadcast",
    employer: true,
    thumb: shot("scoreocr-card", "On-screen scoreboard driven by Scoreboard OCR, over the package's illustrated test background", 1000, 750),
    video: { src: "/work/demo-ocr.mp4", poster: "/work/demo-ocr.jpg", caption: "Demo, 36 seconds, no sound: Scoreboard OCR reading a scoreboard video in real time and updating the vMix graphic. The LED board is computer-drawn for the demo; the OCR, control panel and graphic are the real package.", demo: true },
    summary: "A Python tool that reads the gym's LED scoreboard from a camera and updates the on-air scoreboard in vMix, with a control panel for everything else.",
    cover: shot("scoreocr-control", "Scoreboard OCR control panel with a sample game", 1000, 714),
    overview: "A camera points at the gym scoreboard. The tool reads the score, clock, period and fouls several times a second and drives the Brooklyn College scoreboard graphic in vMix, so the solo operator doesn't have to type scores during a game.",
    challenge: "The main camera runs about five seconds behind the scoreboard camera, the LED board shows unlit bulbs that look like 8s, and a solo operator can't keep score by hand while switching a broadcast.",
    background: [
      "As technical producer, and often the only operator, I switch cameras, run audio and graphics and watch the program output at the same time. Typing scores into a scorebug is one more job, and it's the one that falls behind when something else needs attention.",
      "I wanted the scoreboard to update from data that already exists instead of being entered a second time. My first try was a browser scorebug for vMix meant to pull from SIDEARM live stats. The design and a manual control panel worked, but the live feed was never confirmed working. Scoreboard OCR reads the gym's own scoreboard instead.",
    ],
    fixes: [
      { problem: "In the first scorebug, changing the score meant editing the code.", fix: "Added a control panel inside the graphic, shown and hidden with the C key.", result: "Scores could be changed during a game, but by hand, which didn't solve the real problem." },
      { problem: "The LED board's unlit bulbs are faintly visible, so the reader saw extra segments and turned digits into 8s.", fix: "Only clearly lit segments count, and a blank fouls field reads as zero.", result: "Digits are read from the lit segments only." },
      { problem: "A single bad frame could put a wrong score on air.", fix: "A new value has to be read on more than one frame before it's used, and impossible jumps need many more.", result: "One-frame misreads don't reach the graphic." },
      { problem: "The main camera runs about five seconds behind the scoreboard camera, so the score changed before viewers saw the basket.", fix: "A sync delay holds each new value until the main camera catches up, adjustable live from the control panel.", result: "The score changes when the basket appears on screen." },
    ],
    features: [
      "Seven-segment reader for the LED board, with per-field boxes set once per venue",
      "Filters out unlit \"ghost\" bulbs and reads a blank fouls field as zero",
      "Sync delay that holds each new value until the delayed main camera shows the same moment, adjustable live",
      "Web control panel for teams, logos, possession, bonus, timeouts, half and final, with manual +1/+2/+3 when OCR is off",
      "ScoreBird mode that takes the same data straight from the scoreboard controller, no camera",
    ],
    aiNote: "The code was generated using AI tools under my direction.",
    tech: ["Python", "OpenCV", "NumPy", "JavaScript", "vMix API", "HTML and CSS"],
    process: [
      "A new number has to be read on more than one frame before it goes on air; impossible values need many more.",
      "Values are timed from the moment they first appear, so the scoreboard lines up with the delayed camera.",
      "The graphic runs as a vMix browser input, and the control panel works from any phone or laptop on the network.",
      "Numbered batch files cover install, calibration, running with a preview and ScoreBird testing.",
    ],
    solution: "Score, clock, period and fouls update on their own and stay in sync with the main camera, while the operator keeps manual control of everything else.",
    outcomes: [
      "Used on air in Brooklyn College basketball broadcasts.",
      "Screenshots are from running the package on December 26, 2026, with a sample game entered by hand.",
    ],
    links: [],
    gallery: [shot("scoreocr-bug", "The scoreboard graphic it drives, with possession, bonus and fouls", 1000, 189)],
  },
  {
    slug: "bc-graphics",
    title: "BC Graphics: team stats, lower thirds and game intro",
    kind: "Live broadcast graphics",
    group: "broadcast",
    employer: true,
    thumb: shot("bcg-card", "Team stats board from BC Graphics, showing a sample York at Brooklyn final", 1000, 750),
    video: { src: "/work/demo-bcg.mp4", poster: "/work/demo-bcg.jpg", caption: "Demo, 26 seconds, no sound: BC Graphics' real control page and graphics running a sample game. Team stats goes on air, a stat is changed live, then the lower third and the game intro.", demo: true },
    summary: "A Windows app that runs three on-air graphics for Brooklyn College basketball in vMix, with one control page to fill and take them in and out.",
    cover: shot("bcg-stats", "Team stats board with shooting, rebounds, assists, turnovers, steals, blocks and leaders", 1000, 538),
    overview: "BC Team Stats is a single .exe. It starts a small local server, and vMix loads three of its pages as Web Browser inputs on overlay channels: a team stats board, a lower third and a game intro. The operator fills everything in from one control page and takes each graphic in or out from there, from the keyboard or from a Stream Deck.",
    background: [
      "I want to be able to run a whole live broadcast on my own: cameras, audio, graphics, scoreboard and monitoring. Every graphic run by hand is one more job on top of the rest, so I spent months looking at how software could take some of that work.",
      "From July to October 2026 I looked at what we already had and what was out there: vMix, FloSports and Singular UNO, SIDEARM live stats as XML or JSON, StatCrew, Scorebird and Sportzcast. Several scoreboard integrations needed hardware wired to the gym scoreboard, which we don't have (\"No physical\"), and one only supported football. So I went with graphics that run as web pages inside vMix and need no new equipment.",
      "In December I started with an overlay for Production Truck, switched it to vMix, which I'd be using, and grew it into this app.",
    ],
    challenge: "A solo operator needs halftime and final stats, player names and a pregame matchup on screen without building graphics in vMix by hand during a game.",
    features: [
      "Team stats board: field goals, threes and free throws as made-attempts with percentages, plus rebounds, assists, turnovers, steals, blocks and each team's leader; any row can be hidden",
      "Lower third with saved presets, a timed auto take-out and a button that fills it from the stat leaders",
      "Game intro with team records, a venue and time line and a selectable center logo",
      "Logo library loaded from a folder next to the app, so a new opponent takes one file",
      "Control page with a live preview of what vMix sees, keyboard shortcuts (T, L, G, H, F) and an API for Stream Deck buttons",
      "Packaged as one Windows .exe with a plain how-to file; game data is saved next to it and survives a restart",
    ],
    aiNote: "The code and Windows packaging were generated using AI tools under my direction.",
    fixes: [
      { problem: "The first Production Truck package showed only a white screen.", fix: "The files were inside a subfolder instead of at the top of the package, so it was rebuilt with them at the root.", result: "Rebuilt package delivered; I moved the project to vMix soon after." },
      { problem: "Setup needed Node.js installed and a batch file started before every game. I asked for a simpler way.", fix: "Packaged the server and graphics into one Windows .exe.", result: "Double-click the app, and the control page opens on its own." },
      { problem: "A team without a logo left an empty badge on the graphics.", fix: "The team's abbreviation moves into the badge spot.", result: "Graphics look finished even before a logo is added." },
      { problem: "A second game intro design couldn't show team logos and its center box didn't resize.", fix: "Went back to the first intro and replaced the VS badge with a logo I can pick.", result: "Team logos and a custom center logo both work." },
    ],
    dropped: [
      "The score bug, cut from the app once the stats board, lower third and intro were the focus.",
      "A second game intro design based on a reference image, replaced by the first design with a selectable center logo.",
      "Highlighting the better team's number on each stat row, removed because I didn't like how it looked.",
      "Filling the stats board automatically from the live stats feed, proposed but not built. Stats are typed in.",
    ],
    tech: ["Node.js", "JavaScript", "HTML and CSS", "vMix Web Browser inputs", "Server-sent events", "pkg"],
    process: [
      "Each graphic is its own page on its own vMix overlay channel, so they can be taken in and out independently.",
      "The control page pushes changes to the graphics instantly, and a graphic that reloads while on air comes back on its own.",
      "Halftime, end-of-period and final titles are one click, so the board is ready the moment the period ends.",
    ],
    solution: "Stats, names and the matchup go on air from one page in a few clicks, without touching vMix's title editor during the game.",
    outcomes: [
      "Used on air in Brooklyn College basketball broadcasts.",
      "Screenshots are from running the app on December 26, 2026, with a sample game and placeholder logos entered by hand.",
    ],
    links: [],
    gallery: [
      shot("bcg-intro", "Game intro with both teams, records, conference and venue line", 1000, 427),
      shot("bcg-lower", "Lower third for a player, with team logo", 1000, 297),
      shot("bcg-control", "Control page with the program preview and stats entry", 1000, 733),
    ],
  },
  {
    slug: "accounting-standards",
    title: "Accounting Standards Inc. website",
    kind: "Website upgrade for a Brooklyn accounting firm",
    employer: true,
    group: "web",
    summary: "An upgrade of the firm's Next.js site: clearer services, a tax deadline calendar, a document checklist and locked-down admin pages.",
    cover: shot("acc-after", "Accounting Standards Inc. home page after the upgrade", 720, 646),
    overview: "Accounting Standards Inc. is a tax, bookkeeping and payroll firm on Coney Island Avenue in Brooklyn. I upgraded its existing site instead of replacing it, keeping the firm's look and logo.",
    challenge: "The site needed to tell visitors faster what the firm does and who runs it, give clients practical tools for tax season, and close gaps in how its admin pages and data were handled.",
    role: [
      "Led the upgrade: set the scope from a review of the firm's site and local competitors",
      "Reviewed every change in a private preview before it goes to the owner",
    ],
    features: [
      "Home page built around the firm's services and its founder, with call and consultation buttons",
      "Tax calendar with federal and New York dates that visitors can add to their own calendar",
      "Document checklist, service pages, privacy and terms pages, and a page for broken links",
      "Admin routes locked, account data removed from the repository and Next.js updated",
    ],
    aiNote: "The code was generated using AI tools under my direction.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Resend", "Neon Postgres"],
    process: [
      "Read through the existing code and ran it locally before changing anything.",
      "Upgraded the current design instead of starting over, after comparing both approaches.",
      "Kept every change local for the owner to preview before anything goes live.",
    ],
    solution: "Visitors see the firm's services, the next tax deadline and how to book within the first screen, and clients get a calendar and checklist they can use during tax season.",
    outcomes: ["The upgrade is built and ready for the owner's approval. The live site has not changed yet."],
    links: [],
    redesigns: [
      { page: "Home page", live: false, beforeLabel: "Live now", afterLabel: "My upgrade", before: shot("acc-before", "Accounting Standards home page, live now", 720, 646), after: shot("acc-after", "Accounting Standards home page, my upgrade", 720, 646) },
    ],
    gallery: [shot("acc-calendar", "Accounting Standards tax calendar page", 720, 787)],
  },
  {
    slug: "david-and-sons-barbershop",
    thumb: shot("david-card", "David & Sons Barbershop home page", 1000, 750),
    title: "David & Sons Barbershop",
    kind: "Business website",
    group: "web",
    summary: "A barbershop site with services, prices, reviews and Booksy booking, moved to accounts the owner controls.",
    cover: shot("david", "David & Sons Barbershop home page", 981, 1576),
    phone: shot("david-phone", "David & Sons Barbershop on a phone", 378, 2100),
    overview: "A one-page website for a family barbershop on Cortelyou Road in Brooklyn.",
    challenge: "Customers need to see services and prices, read reviews and book a chair from a phone. The old site was tied to an account the shop could no longer reach.",
    role: ["Built and launched the shop's website as client work", "Connected Booksy booking", "Moved hosting to the shop's own GitHub and Cloudflare accounts after the old account was lost", "Maintain the site"],
    features: ["Services and prices matched to the shop's Booksy listing", "Google reviews on the page", "Booking one tap away on a phone"],
    aiNote: "The code was generated using AI tools under my direction.",
    tech: ["HTML", "CSS", "JavaScript", "Booksy", "Cloudflare Pages", "GitHub"],
    process: ["Plain HTML, CSS and JavaScript with no build step.", "Deploys automatically from the shop's GitHub repository to Cloudflare Pages."],
    solution: "A fast, simple site the shop owns and can point customers to, with booking one tap away.",
    outcomes: ["Live at david-and-sons-barbershop.pages.dev, with Booksy booking and Google reviews on the page (checked December 26, 2026).", "Hosted on accounts the shop owns, so it no longer depends on anyone else's login."],
    todo: "Add a one-line quote from David, and any result he has noticed (bookings, calls).",
    links: [{ label: "Open the live site", href: "https://david-and-sons-barbershop.pages.dev" }],
  },
  {
    slug: "nc-reset-remodeling",
    title: "N&C Reset Remodeling",
    kind: "Business website",
    group: "web",
    summary: "A multi-page site for a commercial remodeling and retail services company.",
    cover: shot("nc", "N&C Reset Remodeling home page", 1000, 2292),
    phone: shot("nc-phone", "N&C Reset Remodeling on a phone", 390, 2600),
    overview: "A company website for N & C Reset Remodeling Corp in Brooklyn, a commercial remodeling and retail services company.",
    challenge: "The site needed to present the company's services, take quote requests and list job openings.",
    role: ["Wrote the build specification and directed the build", "Launched the company's seven-page site, credited in its footer as SSIDDIQUE2k"],
    aiNote: "The code was generated using AI tools from my build specification.",
    tech: ["HTML", "CSS", "JavaScript", "Vercel"],
    solution: "Visitors can learn what the company does, request a quote or apply to join the team.",
    outcomes: ["Live on the company's own domain with seven pages: home, about, services, careers, contact, privacy and terms, and quote requests throughout (checked December 26, 2026)."],
    todo: "Add a one-line quote from the company if they will give one. Confirm the challenge line matches what they asked for.",
    links: [{ label: "Open the live site", href: "https://www.ncresetremodeling.com" }],
  },
  {
    slug: "cyblime-cycling-club",
    title: "Cyblime Cycling Club",
    kind: "Club website with a racing game",
    group: "web",
    resumeLine: "Brooklyn cycling club site with Strava ride listings, club stories and a racing game.",
    summary: "A Brooklyn cycling club site with rides that list themselves from Strava, club stories, and a racing game built into the homepage.",
    cover: shot("cyblime", "Cyblime Cycling Club home page with the Cyblime Sprint game in the hero", 1000, 1382),
    phone: shot("cyblime-phone", "Cyblime Cycling Club on a phone", 390, 1790),
    overview: "The website for CyBlime Cycling Club, a Brooklyn club for riders of every level. I rebuilt it from scratch and look after it as client work.",
    challenge: "The old site was a Django app. The club wanted something fun and interactive, upcoming rides that update without anyone typing them in, and an easy way to post club news without touching code.",
    role: [
      "Client work for the club: chose a fresh rebuild to replace the old Django site",
      "Ran a full QA audit of the new site (25 issues) and fixed them",
      "Host and maintain the site on Railway",
    ],
    features: [
      "Upcoming group rides listed automatically from the club's Strava calendar, with a \"coming soon\" card when none are posted",
      "Club stories with a password-protected posting page: photos, YouTube videos, article links and a rider of the week",
      "The club's Instagram feed and Strava club activity",
      "Cyblime Sprint, a click-to-pedal racing game in the homepage hero (its own case study)",
    ],
    aiNote: "The code was generated using AI tools under my direction.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "Railway", "Strava calendar feed and widgets"],
    process: [
      "Plain Node.js with no add-on packages; pages are put together on the server so they arrive complete.",
      "Stories and photos are saved on a Railway volume, written in one step so a crash can't leave a half-saved file.",
      "Link previews for articles block requests to private network addresses.",
      "Automated tests cover posting, the ride feed, address redirects and the game.",
    ],
    fixes: [
      {
        problem: "Ride times change every week, and the club wanted them updated without anyone doing it by hand.",
        fix: "The server reads the club's Strava calendar feed and refreshes it in the background.",
        result: "New Strava group rides show up on the site on their own.",
      },
      {
        problem: "Content jumped around while the homepage loaded.",
        fix: "Built stories and the next ride on the server, sized the backup font to match the real one, and reserved space for the Instagram feed.",
        result: "Layout shift measured 0, and Lighthouse scored 100 in all four categories on mobile and desktop.",
      },
    ],
    solution: "A fast club site that keeps itself current: rides come from Strava, the club posts its own stories, and visitors can race a lap of Prospect Park right on the homepage.",
    outcomes: [
      "Live, with automatic ride listings, club stories and the Cyblime Sprint game (checked December 27, 2026).",
      "Lighthouse 100 for performance, accessibility, best practices and SEO on the homepage, mobile and desktop (December 2026).",
    ],
    todo: "Swap the link to the club's own domain once it moves over. Confirm the challenge line matches what the club asked for.",
    links: [
      { label: "Open the live site", href: "https://web-production-abb25.up.railway.app" },
      { label: "Play Cyblime Sprint", href: "https://web-production-abb25.up.railway.app/sprint" },
    ],
  },
  {
    slug: "cyblime-sprint",
    thumb: shot("sprint-card", "Cyblime Sprint final sprint on the Coney Island boardwalk", 1000, 750),
    title: "Cyblime Sprint",
    kind: "Browser racing game",
    group: "software",
    hideOnResume: true,
    summary: "A click-to-pedal bicycle race on the Cyblime Cycling Club site: tap as fast as you can to beat three computer riders around Brooklyn.",
    cover: shot("sprint-coney", "Cyblime Sprint: the final sprint on the Coney Island route", 1000, 564),
    video: { src: "/work/demo-sprint.mp4", poster: "/work/demo-sprint.jpg", caption: "Demo, 25 seconds, no sound: a full Prospect Park race on the live site, from the start screen through the countdown and final sprint to the result. A test script sends the clicks, about seven a second.", demo: true },
    overview: "A racing game built into the club's website. Every click, tap or space-bar press is one pedal stroke: the faster you press, the faster your rider pedals past Brooklyn scenery to the finish line.",
    challenge: "The club wanted something playful that people would remember and send to friends. It had to make sense in seconds, play well on a phone, keep public leaderboards fair, and not slow down the club's homepage.",
    role: [
      "Wrote the game plan and directed the build as part of the club's site",
      "Tested balancing, screen sizes, browsers and accessibility, and deployed it on the club's Railway service",
    ],
    features: [
      "Quick race against three computer riders with different styles (a fast starter, a steady rider, a late sprinter), at four difficulty levels",
      "Time trial against a ghost of your best lap",
      "A weekly challenge that resets Monday at midnight New York time, with a podium and past winners",
      "Challenge links that replay your race for a friend to beat",
      "Six routes: Prospect Park, Brooklyn Bridge, Brooklyn Waterfront, Coney Island, a night ride and a two-lap endurance race",
      "Ten unlockable jerseys, rider customization, achievements and personal records",
      "Result images in four social sizes, with a QR code to the challenge",
      "An assisted hold-to-pedal mode, ranked separately",
    ],
    aiNote: "The code was generated using AI tools under my direction.",
    tech: ["JavaScript", "Canvas 2D", "Web Audio API", "Node.js", "Railway"],
    process: [
      "The race physics run at a fixed 120 steps a second and are shared by the browser and the server. The server re-plays every race from its recorded strokes, so a time sent by the browser is never trusted.",
      "Riders are drawn and animated in code: the legs follow the pedals, the wheels turn with speed, and the scenery moves in layers.",
      "No game engine or framework; the sounds are generated in the browser, with no audio files.",
      "No accounts: a rider name and an anonymous player ID, with each player's best time kept once per board.",
    ],
    fixes: [
      {
        problem: "The game page jumped when the game loaded (layout shift 0.307).",
        fix: "Reserved the game's space in the page before the script draws it.",
        result: "Layout shift 0, and the page's Lighthouse performance score went from 85 to 100.",
      },
      {
        problem: "Riders were drawn so large that the four of them covered each other at the start line.",
        fix: "Sized the riders to the race area and widened the camera's view.",
        result: "Opponents stay in view around your rider, with gap markers for riders off screen.",
      },
    ],
    gallery: [
      shot("sprint-results", "Cyblime Sprint results screen", 1000, 564),
      shot("sprint-rider", "Cyblime Sprint rider customization", 720, 658),
    ],
    solution: "Visitors can race from the club's homepage in seconds, or open the full game for routes, leaderboards, the weekly challenge and challenges to friends. After each race, the game invites them to join the real club on Strava.",
    outcomes: [
      "Live on the club's homepage and at /sprint (December 27, 2026).",
      "Balanced in automated tests: about 30 seconds at 3 clicks a second, 17 at 6 and 11 at 10.",
      "Tested in Chrome, Firefox and Safari's engine at 14 screen widths, with touch, mouse and keyboard. Not yet tested on a physical phone.",
    ],
    todo: "Add real usage once people have played: races run, leaderboard entries, challenges sent.",
    links: [{ label: "Play Cyblime Sprint", href: "https://web-production-abb25.up.railway.app/sprint" }],
  },
  {
    slug: "finguide",
    thumb: shot("finguide-card", "FinGuide home page", 1000, 750),
    title: "FinGuide",
    kind: "AI web app",
    resumeLine: "Team capstone (AWS re/Start): Django finance app with an AI assistant, deployed on AWS EC2.",
    group: "software",
    summary: "A financial literacy web app with an AI chat assistant that answers from a curated finance dataset, plus budget and loan calculators.",
    cover: shot("finguide", "FinGuide home page", 1000, 672),
    overview: "A Django web app that teaches personal finance. Its chat assistant retrieves relevant entries from a financial literacy dataset before answering, and its calculators handle budgets, compound interest, loans and investment growth.",
    challenge: "General chatbots can give confident but wrong money advice. The assistant needed to answer from a known dataset and stay useful when the AI model is unavailable.",
    role: ["Built with my capstone team for AWS re/Start (Per Scholas)"],
    aiNote: "Team project. I wrote parts of the code, with assistance from AI tools.",
    tech: ["Python", "Django", "LangChain", "Ollama (Llama 3.2)", "Chroma", "Docker", "AWS"],
    process: [
      "Retrieval-augmented generation: the assistant looks up matching dataset entries and answers from them.",
      "A simple keyword search takes over when the vector search or model is unavailable.",
      "Budget and loan calculations run on the server, independent of the AI.",
      "Packaged with Docker, with notes for deploying on AWS.",
    ],
    solution: "One place to ask money questions and run the numbers, with answers grounded in a curated dataset.",
    outcomes: ["Deployed during the capstone on an AWS EC2 instance (t3.small).", "Screenshots are from a local run on December 26, 2026, with the AI model switched off."],
    links: [{ label: "Source on GitHub", href: "https://github.com/SSIDDIQUE2k/FinGuide-Final_Capstone-" }],
    gallery: [
      shot("finguide-chat", "FinGuide AI chat assistant", 1000, 672),
      shot("finguide-budget", "FinGuide budget calculator with a $5,000 income", 1000, 672),
    ],
  },
  {
    slug: "osrs-coach",
    thumb: shot("osrs-card", "OSRS Coach sidebar panel", 1000, 750),
    title: "OSRS Coach",
    kind: "Open-source RuneLite plugin",
    group: "software",
    resumeLine: "Java plugin for the RuneLite client, accepted into the official Plugin Hub.",
    summary: "A Java plugin for the RuneLite game client, accepted into the official Plugin Hub after technical review. It suggests one clear next step for a player's account, with sources and privacy controls.",
    cover: shot("osrs", "OSRS Coach sidebar panel in mock mode", 242, 820),
    overview: "A sidebar plugin for the RuneLite client for Old School RuneScape, accepted into the official Plugin Hub. It gives beginner-friendly advice with source links and never plays the game for you.",
    challenge: "New players get long, conflicting guides. They need one next step that fits their own account, without giving up their privacy.",
    role: [
      "Defined the plugin: advice only and no game input, bank data off by default, and a clearly labeled mock mode",
      "Tested it with Groq, Gemini and Hugging Face API keys",
      "Submitted it to the RuneLite Plugin Hub and took it through technical review",
    ],
    aiNote: "The code was generated using AI tools under my direction.",
    fixes: [
      { problem: "The RuneLite reviewer rejected the use of Thread.sleep and Thread.interrupt in the plugin's retry logic.", fix: "Retries moved onto a scheduled executor that starts and stops with the plugin, so network calls never block.", result: "Both checks passed and the plugin was merged on October 23, 2026." },
    ],
    tech: ["Java", "RuneLite API", "Gradle", "Anthropic and OpenAI-compatible APIs", "OSRS Wiki API"],
    process: ["Every kind of account data sent to the AI can be switched off, and bank data is off by default.", "Retrieved web pages are treated as reference data, not instructions.", "The lookup loop is capped, and missing data is reported as unavailable, never as zero."],
    solution: "Answers give the step, the reason, what to bring, how to start and sources, with a clearly labeled mock mode for trying it without an API key.",
    outcomes: [
      "Merged into the RuneLite Plugin Hub on October 23, 2026 (pull request #18432).",
      "Publicly installable from the Plugin Hub: 15 active installs as of December 26, 2026.",
      "74 automated tests, all passing (run December 26, 2026, on the version published to the Plugin Hub).",
    ],
    note: "The published version's README notes it had not yet been tested against a logged-in game account at release.",
    links: [{ label: "Plugin Hub listing", href: "https://runelite.net/plugin-hub/show/osrs-coach" }, { label: "Merged pull request", href: "https://github.com/runelite/plugin-hub/pull/18432" }, { label: "Read the code on GitHub", href: "https://github.com/SSIDDIQUE2k/-osrs-coach" }],
  },
];

// ---------------------------------------------------------------------------------------
// Verification. Anything marked `pending` is an unconfirmed claim: it appears only in review
// builds (NEXT_PUBLIC_REVIEW=1) and is left out of a normal build. `todo` marks verified text
// that could be stronger; it never hides anything. `npm run readiness` lists both and fails
// while any `pending` item remains.
export const REVIEW = process.env.NEXT_PUBLIC_REVIEW === "1";
export const shown = (x: { pending?: string }) => REVIEW || !x.pending;

// Sources for career facts: Shazib's own Brooklyn College text (Nov 2026), his master career
// prompt (Oct 2026) and his stated notes. No metric, title or duty beyond those is used.
export const career = {
  positioning: "Operations and technology professional with live broadcast production and software experience.",
  targets: "Open to full-time roles in operations and administration, technology operations, procurement and project coordination, and live and broadcast production.",
};

export const bc = {
  org: "Brooklyn College Athletics, City University of New York",
  short: "Brooklyn College Athletics",
  place: "Brooklyn, NY",
  when: "June 2022 to now",
  roles: [
    { title: "Sports Information Assistant and Athletics Rental Supervisor", when: "2026 to now", todo: "Add the month in 2026 you were appointed." },
    { title: "Technical Producer, now solo technical operator for broadcasts", when: "Current" },
    { title: "Recreation Aide, then Game Crew, then Production Staff", when: "From June 2022", todo: "Add the year you moved into each role if you want the dates shown." },
  ],
  // The one-page PDF has room for two role lines.
  resumeRoles: [
    { title: "Sports Information Assistant and Athletics Rental Supervisor", when: "2026 to now" },
    { title: "Technical Producer and solo broadcast operator; earlier Production Staff, Game Crew, Recreation Aide", when: "June 2022 to now" },
  ],
  summary: "The business and the technical side of an athletics department: purchasing through CUNYBuy, technology operations, events and facilities, sports information and the website, and live broadcasts.",
  // Shazib's five areas, in his order. `resume` lines are shorter versions of the same facts for the one-page PDF.
  groups: [
    {
      name: "Procurement and administration",
      points: [
        "Process and track athletics purchases through CUNYBuy: software subscriptions, technology purchases, requisitions, vendor documentation, invoices and renewals.",
        "Prepare purchasing justifications, supporting paperwork and vendor security questionnaires.",
        "Work with athletics leadership, Finance, Purchasing and Information Security on administrative requirements, and follow up with vendors.",
        "Track outstanding documentation and administrative deadlines for the department.",
      ],
      resume: [
        "Process and track athletics purchases through CUNYBuy: requisitions, vendor documents, invoices and software renewals.",
        "Prepare purchasing justifications and vendor security questionnaires; work with Finance, Purchasing and Information Security.",
      ],
    },
    {
      name: "Technology operations",
      points: [
        "Support the purchase and rollout of athletics software, including Hudl and Synergy Sports.",
        "Set up the department's vMix production workflow, including onboarding with the vendor's support team.",
        "Work with campus IT and information security, and with outside technical providers, on systems and streaming issues.",
      ],
      resume: [
        "Support the purchase and rollout of athletics software, including Hudl and Synergy Sports.",
        "Set up the department's vMix production workflow; work with campus IT and outside providers on systems issues.",
      ],
    },
    {
      name: "Event and facility operations",
      points: [
        "Support athletic events through scoreboard operations, live statistics, event preparation, production coordination and game-day logistics.",
        "Support recreation and facility operations, including rental supervision, scheduling, facility access, check-in and timesheet coordination.",
      ],
      resume: [
        "Support athletic events through scoreboard operations, live statistics and game-day logistics.",
        "Supervise facility rentals and support scheduling, facility access, check-in and timesheets.",
      ],
    },
    {
      name: "Sports information and web operations",
      points: [
        "Maintain rosters, schedules, results, athlete biographies and department content on SIDEARM Sports.",
        "Build HTML, CSS and JavaScript pages and tools for the athletics and recreation site, including Recreation Center hours and intramurals.",
        "Manage digital sponsorship placements on the athletics website, coordinating updates with outside vendors.",
      ],
      evidence: { label: "Page redesigns, before and after", href: "/work/athletics-website" },
      resume: [
        "Maintain rosters, schedules, results and athlete biographies on SIDEARM Sports.",
        "Build HTML, CSS and JavaScript pages and tools for the athletics and recreation site; manage sponsor placements.",
      ],
    },
    {
      name: "Broadcast and technical production",
      points: [
        "Produce more than 60 live events a year for NCAA Division III teams, usually as the only operator: cameras, switching, audio, graphics and the stream.",
        "Build productions in vMix and OBS Studio, with Hudl Focus cameras and a scoreboard camera brought in over SDI.",
        "Stream games through FloSports and FloCollege since 2026, and troubleshoot hardware, software, network and stream problems during live events.",
        "Produce highlights, promotional video, athlete features and BarkCast programming.",
      ],
      resume: [
        "Produce 60+ live NCAA Division III broadcasts a year, usually as sole operator, in vMix and OBS Studio.",
        "Stream through FloSports since 2026; troubleshoot cameras, audio, network and stream issues live.",
      ],
      evidence: { label: "Behind the Broadcast: 2020 to 2026", href: "/work/athletics-broadcasts#behind-the-broadcast" },
      evidence2: { label: "Basketball scoreboard overlay", href: "/work/basketball-scoreboard-overlay" },
      evidence3: { label: "Scoreboard OCR for vMix", href: "/work/scoreboard-ocr" },
      evidence4: { label: "BC Graphics: stats, lower thirds, intro", href: "/work/bc-graphics" },
    },
  ],
};

// Facts that appear on the site and resume but that Shazib should still confirm before publishing.
export const factChecks = [
  "Degree: Bachelor of Business Administration, Economics concentration, conferred May 2024.",
  "More than 60 live events a year (your notes say 60+; an older resume said 50 to 60).",
];

export type Job = { when?: string; whenPending?: string; title: string; org: string; place: string; points: string[]; todo?: string; /** points also covered by the Skills list, left off the one-page PDF */ resumeSkip?: string[] };
export const experience: Job[] = [
  {
    when: "September 2023 to now",
    title: "Accounting Apprentice",
    org: "Accounting Standards Inc.",
    place: "Brooklyn, NY",
    points: [
      "Support bookkeeping, financial documentation and office administration using QuickBooks and Excel.",
      "Organize client records and accounting documentation, reconcile transactions and track filing deadlines.",
    ],
  },  {
    when: "June 2026",
    title: "Election Field Technician (seasonal)",
    org: "KNOWiNK, supporting the NYC Board of Elections",
    place: "Queens, NY",
    points: [
      "Supported ballot-on-demand printers and PollPad e-pollbooks at about 14 poll sites on the Rockaway Peninsula during early voting and the primary.",
      "Turned the training material into checklists and reference guides, and planned one driving route covering every site.",
    ],
  },
  {
    when: "March to August 2025",
    title: "Software Engineering Intern",
    org: "PartnerLinQ",
    place: "Cranbury, NJ",
    points: [
      "Contributed to an AI knowledge assistant built on Azure OpenAI and the company's internal documentation.",
      "Supported Jira, Confluence and internal knowledge-management systems, working with developers, product managers and business staff.",
      "Worked with React, JavaScript, Azure services, Excel and SQL.",
    ],
    resumeSkip: ["Worked with React, JavaScript, Azure services, Excel and SQL."],
    todo: "Your notes also use \"Operations & Software Engineering Intern\". Use the title on your offer letter.",
  },
  {
    when: "August to October 2024",
    title: "Office Technology Assistant",
    org: "People's Daycare & Elementary School",
    place: "Brooklyn, NY",
    points: [],
    todo: "No duties are on record. Add one or two lines, or leave it as a title only.",
  },

];

export const education: { name: string; detail: string; todo?: string }[] = [
  { name: "Bachelor of Business Administration, Economics concentration", detail: "Brooklyn College, City University of New York, May 2024" },
  { name: "AWS Certified Cloud Practitioner", detail: "Amazon Web Services, November 2025", todo: "Add your Credly verification link so employers can check it." },
  { name: "AWS re/Start Graduate Certificate", detail: "Per Scholas, 2025" },
  { name: "Software Engineering Certificate", detail: "General Assembly, 2024" },
  { name: "Operating Systems foundations course", detail: "Cisco Networking Academy, 2025", todo: "Your sources name it two ways: Operating Systems and Networking Foundations, or Operating Systems and Computer Hardware Foundations. Confirm the exact name." },
  { name: "AI Software Engineering Fellowship", detail: "Headstarter" },
];

// Kept short for the homepage; the experience page and resume use the same rows.
export const skills = [
  ["Live production", "vMix, OBS Studio, Hudl Focus, FloSports, SIDEARM Live Stats, NDI, SDI, audio, switching"],
  ["Web and software", "JavaScript, React, Next.js, HTML, CSS, Python, Java, SQL, SIDEARM Sports CMS"],
  ["Cloud and systems", "AWS (Certified Cloud Practitioner), Azure, Cloudflare, Vercel, Railway, Git and GitHub"],
  ["Operations and administration", "CUNYBuy procurement, vendor coordination, software renewals, project coordination, Excel, Google Workspace, QuickBooks, Jira"],
];
export const webServices = [
  { name: "Business websites", text: "A site that shows what you offer, where you are and how to book or call, built for phones first." },
  { name: "Redesigns and rebuilds", text: "An outdated or broken site rebuilt, or moved to hosting and accounts you control." },
  { name: "Web tools and software", text: "Booking links, calculators, small dashboards and connections to tools like Booksy or Strava." },
];

// How a website project runs. These are promises to clients, so they stay out of normal builds until confirmed.
export const webProcess = {
  pending: undefined as string | undefined,
  steps: [
    { name: "Short call", text: "You tell me what the site needs to do and who it is for." },
    { name: "Written quote", text: "Scope, timeline and price in writing before any work starts." },
    { name: "Build and review", text: "You review a private link and ask for changes." },
    { name: "Launch", text: "The site goes live, and you get the logins and a short guide." },
    { name: "Ongoing support", text: "After launch I can keep the site updated, fixed and running." },
  ],
};

export const liveServices = [
  { name: "Switching", text: "Choosing the shot that goes to air, from every camera in the show." },
  { name: "Audio", text: "Building the mix and keeping it clean for the whole event." },
  { name: "Graphics", text: "Scoreboard, game information, names and titles on screen." },
  { name: "Streaming", text: "Getting the program to YouTube, a streaming partner or the platform you use." },
  { name: "Troubleshooting", text: "Finding and fixing problems while the event is live." },
];

// The freelance production offer. Not published until outside work and equipment are confirmed.
// While pending, normal builds show the live production page as experience with a general contact
// link, without event types, equipment, booking steps or the event booking form.
export const liveOffer = {
  pending: "Confirm in writing that your Brooklyn College employment allows outside paid production work, and list the equipment you own or can rent. Until then the freelance offer stays out of the published site." as string | undefined,
  intro: "I bring the same work to your game or event.",
  events: ["School and college games", "Tournaments and league days", "Graduations and ceremonies", "Community and faith events", "Talks, panels and conferences"],
  equipment: "Equipment is planned for each event. I can work with your venue's cameras and sound, or arrange rentals. Anything I bring is listed in your quote.",
  steps: [
    { name: "Tell me about the event", text: "Date, venue, what happens and where it should stream." },
    { name: "Plan and quote", text: "Cameras, sound, graphics and internet are checked, then quoted in writing." },
    { name: "Show day", text: "Setup, a test stream and the live production." },
    { name: "After", text: "The recording stays on your channel or is sent to you." },
  ],
};

// Client and supervisor quotes. Empty until real quotes arrive, with written permission to publish.
// The section stays hidden while this list is empty. Example shape (do not publish invented text):
// { quote: "…", name: "David", role: "Owner", org: "David & Sons Barbershop", page: "websites", permission: "2027-01-05 by text" }
export type Testimonial = { quote: string; name: string; role: string; org: string; page: "websites" | "live-production" | "experience"; permission: string };
export const testimonials: Testimonial[] = [];

// Broadcast footage and stills for the live production page. Add files to /public/live and list them here.
// Only footage you are allowed to show. Hidden while empty.
export type Footage = { src: string; poster: string; caption: string; permission: string };
export const footage: Footage[] = [];

// The parts of a broadcast, for the signal-path strip. From Shazib's own description of the setup.
export const signal = [
  { step: "Cameras", text: "A Hudl Focus camera follows play; a second camera on the scoreboard comes in over SDI." },
  { step: "Switching", text: "Choosing what goes to air, shot by shot, in vMix or OBS Studio." },
  { step: "Audio", text: "Building and watching the sound mix." },
  { step: "Graphics", text: "Score and game information on screen." },
  { step: "Stream", text: "The program goes out to the stream; FloSports carries some games." },
];

export const LIVE_TOPIC = "Live production or event coverage";
// While the live production offer is unconfirmed, normal builds do not invite event bookings.
export const topics = ["Full-time role or job opportunity", "Website or software project", ...(shown(liveOffer) ? [LIVE_TOPIC] : []), "Something else"];

// The third door's label promises a service, so it shortens while the offer is unconfirmed.
export const doorLabel = (d: (typeof doors)[number]) => (d.href === "/live-production" && !shown(liveOffer) ? "Live Production" : d.label);

// ---------------------------------------------------------------------------------------
// Behind the Broadcast. Public Brooklyn College Bulldogs YouTube streams, shown with YouTube's
// own embed (click to play). Every timestamp and observation below was checked by viewing
// sampled frames on December 26, 2026. Audio was not assessed. Nothing is downloaded or re-hosted.
export type Broadcast = { id: string; title: string; date: string; era: "before" | "after"; note: string; max: string };
export const broadcasts: Record<string, Broadcast> = {
  hunter2020: { id: "_g9-wB0m2fE", title: "Men's basketball vs. Hunter", date: "January 31, 2020", era: "before", note: "Before Shazib joined. Pre-pandemic production.", max: "720p" },
  ccny2022: { id: "UPXgKalgBI0", title: "Men's basketball vs. CCNY", date: "January 19, 2022", era: "before", note: "Before Shazib joined (June 2022).", max: "720p" },
  ccny2026: { id: "kF6XfCAutco", title: "CUNYAC semifinal: Brooklyn vs. CCNY", date: "February 25, 2026", era: "after", note: "Produced by Shazib as the only operator.", max: "1080p" },
  jj2026: { id: "hEYMVsnL5kA", title: "CUNYAC women's semifinal: Brooklyn vs. John Jay", date: "February 25, 2026", era: "after", note: "Produced by Shazib as the only operator.", max: "1080p" },
};

export type Moment = { label: string; before?: { t: number; text: string }; after?: { t: number; text: string } };
export type Comparison = { key: string; tab: string; before: string; after: string; moments: Moment[] };
export const comparisons: Comparison[] = [
  {
    key: "ccny",
    tab: "Same matchup: CCNY, 2022 and 2026",
    before: "ccny2022",
    after: "ccny2026",
    moments: [
      { label: "Score on screen", before: { t: 900, text: "A camera pointed at the arena scoreboard, shown as an inset in the corner." }, after: { t: 900, text: "A digital score bar with team logos, score, period and game clock." } },
      { label: "Opening", before: { t: 5, text: "Wide shot of warm-ups, no title graphic." }, after: { t: 5, text: "Matchup graphic with both team logos over warm-ups." } },
      { label: "Camera positions", before: { t: 1400, text: "One elevated camera follows play throughout this stretch." }, after: { t: 390, text: "A second, court-level camera covers the team huddles." } },
      { label: "Framing", after: { t: 1400, text: "Tighter framing on free throws, back to the wide view for play." }, before: { t: 1400, text: "Wide framing for play throughout this stretch." } },
      { label: "Breaks", before: { t: 2700, text: "The stream holds on a wide shot of the court, no graphics." }, after: { t: 2700, text: "Matchup card and a sponsor banner during the break." } },
    ],
  },
  {
    key: "hunter",
    tab: "2020 and 2026: not a straight line",
    before: "hunter2020",
    after: "ccny2026",
    moments: [
      { label: "On-camera talent", before: { t: 30, text: "Two commentators on camera with headsets, over a digital score bug." } },
      { label: "Name graphics", before: { t: 3000, text: "A lower-third name graphic." } },
      { label: "Score on screen", before: { t: 900, text: "Digital score bug with score and period." }, after: { t: 900, text: "Digital score bar with logos, period and game clock." } },
      { label: "Breaks", after: { t: 2700, text: "Matchup card and a sponsor banner." } },
    ],
  },
  {
    key: "jj",
    tab: "Another 2026 game: women's semifinal",
    before: "ccny2022",
    after: "jj2026",
    moments: [
      { label: "Opening", after: { t: 10, text: "Matchup graphic, shot from a second camera position across the gym." }, before: { t: 5, text: "No title graphic; one camera." } },
      { label: "Score on screen", after: { t: 1500, text: "Score bar with quarter and clock." }, before: { t: 900, text: "Scoreboard camera inset." } },
      { label: "Breaks", after: { t: 3600, text: "Matchup card and sponsor banner." } },
      { label: "Final", after: { t: 7000, text: "Score bar shows the final: Brooklyn 95, John Jay 80." } },
    ],
  },
];

// What the footage shows across the three periods. Observations only; no cause is claimed.
export const eras = [
  { when: "January 2020", what: "Digital score bug, two commentators on camera, a lower-third name graphic. Up to 720p." },
  { when: "December 2021 to January 2022", what: "One elevated camera. The arena scoreboard shown through a second camera as a corner inset. No title or break graphics. Up to 720p." },
  { when: "June 2022", what: "Shazib joins Brooklyn College Athletics." },
  { when: "February 2026", what: "Digital score bar with logos, period and clock; matchup and sponsor graphics; a second camera position. Up to 1080p. These games streamed on YouTube, before FloSports coverage began later in 2026." },
];

// Shazib's part. Confirmed facts only; anything about specific broadcasts waits for confirmation.
export const broadcastRole = {
  confirmed: [
    "Joined Brooklyn College Athletics in June 2022, after the 2020 and 2021 to 2022 broadcasts shown here.",
    "Produces more than 60 live events a year, usually as the only operator.",
    "Set up the department's vMix production workflow, including onboarding with the vendor's support team.",
    "Runs the scoreboard camera feed over SDI and keeps it in sync with the main Hudl camera.",
    "Supported the purchase and rollout of athletics software, including Hudl.",
  ],
  pending: undefined as string | undefined,
  specific: "I produced both February 25, 2026 semifinal broadcasts shown here as the only operator, switching them live and setting up their graphics package.",
  team: "Changes since 2022 were made by the department as a team. The list above is my confirmed part.",
};
