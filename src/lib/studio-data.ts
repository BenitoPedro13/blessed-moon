export type ProjectVisualVariant =
  | "calendar"
  | "analytics"
  | "commerce"
  | "realestate"
  | "portfolio"
  | "photography"
  | "geospatial"
  | "eyewear"
  | "furniture"
  | "rodizio"
  | "fairs"
  | "language"
  | "grid"
  | "election"
  | "lesson"
  | "transit"
  | "pipeline"
  | "microservices"
  | "streaming"
  | "network"
  | "design-automation"
  | "bot"
  | "wall"
  | "curtain"
  | "forest";

type ProjectStep = {
  phase: string;
  title: string;
  body: string;
};

type ProjectDetail = {
  title: string;
  body: string;
};

type ArchitectureLayer = {
  layer: string;
  label: string;
  detail: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

/** Curated filter facet for `/work`'s index. `tags` are descriptive and
 * uneven ("Motion" / "Motion Design"), so they aren't filtered on. */
export type ProjectCategory = "product" | "data" | "sites";

export const PROJECT_CATEGORIES: readonly { value: ProjectCategory; label: string }[] = [
  { value: "product", label: "Product & SaaS" },
  { value: "data", label: "Data & dashboards" },
  { value: "sites", label: "Sites & commerce" },
];

export type StudioProject = {
  slug: string;
  title: string;
  tagline: string;
  index: string;
  year: string;
  role: string;
  timeline: string;
  team: string;
  description: string;
  problem: string;
  approach: string;
  outcome: string;
  tags: readonly string[];
  category: ProjectCategory;
  stack: readonly string[];
  visual: ProjectVisualVariant;
  cover: ProjectImage;
  screenshots: readonly ProjectImage[];
  video?: { src: string; poster: string; caption: string };
  process: readonly ProjectStep[];
  architecture: readonly ArchitectureLayer[];
  features: readonly ProjectDetail[];
  challenges: readonly ProjectDetail[];
  links: readonly { label: string; href: string }[];
};

export const STUDIO_PROJECTS: readonly StudioProject[] = [
  {
    slug: "desmolde",
    title: "Desmolde",
    tagline: "An independent fashion movement's site and event platform, on a ground of paper, paint and stage curtain",
    index: "25",
    year: "2026",
    role: "Art direction, motion and full-stack development",
    timeline: "November 2026 — live, event on 5 December 2026",
    team: "Solo delivery; brand and content from the Desmolde collective",
    description:
      "The site of Desmolde, an independent fashion movement in Rio de Janeiro, and of its first event, Temporada 1: manifesto, values, the people of the scene, the programme, an invitation that confirms attendance, a venue map and a walkable pixel-art version of the building.",
    problem:
      "The movement's identity lived in its posts: xerox paper, red, torn edges, brush lettering. The site had to carry that rawness and do one job above all, get people to confirm attendance, since the QR code on the printed invitation opens the site's invitation directly. On the night it also had to guide visitors through a six-level building whose lift only reaches the fourth floor.",
    approach:
      "A WebGL ground written for this project: a sheet of paper that tears between sections, red paint that pours over a black cover and writes DES.MOLDE before draining away, and a stage curtain that the visitor's hand pushes like cloth. The invitation page rebuilds the physical piece, a kraft card hanging from a cord that the visitor tears open, and the RSVP goes through a server action with explicit consent. The venue became a walkable map in Canvas 2D with a customisable avatar, drawn from the organiser's annotated floor plans, while a plain list stays the complete accessible version.",
    outcome:
      "Live at desmolde.com.br ahead of Temporada 1 on 5 December 2026: the manifesto and values, the scene's interviews and videos, the programme, RSVP, a map that switches to what is happening now on the day, and the building to walk through before arriving.",
    category: "sites",
    tags: ["Fashion", "Event Platform", "Motion Design"],
    stack: ["Next.js", "TypeScript", "React", "WebGL / OGL", "Canvas 2D", "Radix UI", "AWS S3 + CloudFront", "Terraform"],
    visual: "curtain",
    cover: {
      src: "/projects/desmolde/opening.png",
      alt: "Desmolde home: DES.MOLDE in red brush lettering on a sheet of creased xerox paper",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/desmolde/opening.png", alt: "The opening: DES.MOLDE in red brush lettering on creased paper, with the site's navigation and music and pause controls", width: 1440, height: 900 },
      { src: "/projects/desmolde/manifesto.png", alt: "The manifesto in white condensed capitals over a red curtain: não esperamos reconhecimento, criamos, construímos", width: 1440, height: 900 },
      { src: "/projects/desmolde/tear.png", alt: "A torn paper edge opening onto the red ground, under the line 'a moda independente deve criar o próprio palco'", width: 1440, height: 900 },
      { src: "/projects/desmolde/values.png", alt: "The movement's values as a numbered index on paper: irmandade, coragem, trabalho árduo", width: 1440, height: 900 },
      { src: "/projects/desmolde/temporada.png", alt: "Temporada 1 on a red curtain: date 05.12.2026, Rua da Alfândega, 50, Centro, 17h, and a 'Confirmar presença' button", width: 1440, height: 900 },
      { src: "/projects/desmolde/convite.png", alt: "The invitation page: a kraft card hanging from a red cord over the curtain, above the e-mail and WhatsApp fields", width: 1440, height: 900 },
      { src: "/projects/desmolde/jogo.png", alt: "The walkable building: the avatar editor beside the pixel-art ground floor, with the DES.MOLDE floor lettering, lift and stairs", width: 1440, height: 900 },
      { src: "/projects/desmolde/mapa.png", alt: "The map page as a plain list of floors and spaces, each marked 'a confirmar' until the programme is final", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Read the movement first", body: "The brand book, the identity deck, the Instagram design file and the live grid were read before any design; every fact on the site traces back to them or to the organisers." },
      { phase: "02", title: "Choose the ground", body: "Two engines were defined to the same depth; a new one made of paper, tear and paint was chosen over porting an earlier fabric engine, because paper and red are what the posts are made of." },
      { phase: "03", title: "One goal per page", body: "The home is the movement's walk; the invitation confirms attendance; Temporada 1 carries the programme; the map and the building serve the day itself." },
      { phase: "04", title: "The building, from the organiser's plans", body: "Floors, stairs, lift and spaces were redrawn over several rounds of the organiser's annotated plans and venue photos, until the game matched the real building." },
    ],
    architecture: [
      { layer: "Ground", label: "WebGL with OGL", detail: "Paper, tear, poured paint and a cloth field for the curtain, behind every page, with a visible pause control." },
      { layer: "Web", label: "Next.js and React", detail: "Typed content files for the manifesto, people, programme and venue; date phases switch the pages before, during and after the event." },
      { layer: "Game", label: "TypeScript and Canvas 2D", detail: "A walkable pixel-art building with an avatar editor, floors, portals and what happens in each space; no new client dependency." },
      { layer: "Media", label: "S3 behind CloudFront", detail: "Videos and images in a private bucket served through a CDN, provisioned with Terraform." },
    ],
    features: [
      { title: "An invitation you tear open", body: "The page is the printed invitation rebuilt: the card hangs from a cord, a finger hint shows the tear, and the form underneath confirms attendance." },
      { title: "The building before the day", body: "Visitors build an avatar and walk the floors to see where the runway, talks, exhibition and rooftop are before they arrive." },
      { title: "A map that knows the date", body: "Before the event the map lists the spaces; on 5 December it shows what is happening now in each one." },
    ],
    challenges: [
      { title: "A curtain that never folds over itself", body: "The hand pushes a grid of damped springs; bounding both the displacement and its slope between nodes keeps the cloth from folding over, at any frame rate." },
      { title: "An opening that can't flash a half-loaded page", body: "A script in the document head raises the black cover before the first paint, under the same conditions as the animation, so the paint always pours over a finished page." },
      { title: "A game that must not be the only way", body: "The walkable building is an extra: the list on the map page holds every floor and space and stays the complete, accessible version." },
    ],
    links: [{ label: "Visit website", href: "https://www.desmolde.com.br" }],
  },
  {
    slug: "mario-carvalho",
    title: "Mario Carvalho",
    tagline: "A psychologist's site that stays calm: a drawn Atlantic forest around words that are hard to say",
    index: "26",
    year: "2026",
    role: "Art direction, design system and front-end development",
    timeline: "November 2026 — in review with the client",
    team: "Solo delivery",
    description:
      "The site of Mario Carvalho, psychologist and psychoanalyst, covering his clinical practice, supervision, teaching and projects, with his brand deck reinterpreted as a drawn Atlantic forest behind pages that have to be clear within a minute.",
    problem:
      "His brand deck asks for depth without turning vulnerability into spectacle, and for a visitor to understand who Mario is and which service to look for in under a minute. Some visitors arrive at a hard moment. Brazil's psychology council also limits what the site may say: no testimonials, no promised results, no prices.",
    approach:
      "Several directions were built as working labs, a breathing veil, water and stone, threads, lithographs and drops, and each was judged against the deck and the client's reactions. The one carried forward is the Mata: the forest as a condition rather than an image, drawn as if by one watercolour illustrator, with no right angles and no texture inside type, and its colours measured against the brand palette. Under it sits a design system of tokens, Literata and Inter, and scoped colour surfaces, with every text and ground pair checked for contrast. A crisis line, CVV 188, sits in the header of every page.",
    outcome:
      "A home page and four service pages (Clínica, Supervisão, Formação, Projetos) in review with Mario on an open, unindexed link. Not launched yet: his registration number and some texts are still to be confirmed with him.",
    category: "sites",
    tags: ["Health", "Illustration", "Design System"],
    stack: ["Next.js", "TypeScript", "React", "WebGL / OGL", "SVG", "Tailwind CSS v4", "shadcn/ui", "Vitest", "Playwright"],
    visual: "forest",
    cover: {
      src: "/projects/mario-carvalho/home.png",
      alt: "Mario Carvalho home: 'Conversas para sustentar o viver' beside a drawn forest with a stream running between purple stones",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/mario-carvalho/home.png", alt: "The home: the slogan beside the drawn forest, with the four services and their plants along the bottom", width: 1440, height: 900 },
      { src: "/projects/mario-carvalho/promise.png", alt: "'Não desviar do que precisa ser dito' beside the stream and stones, drawn in watercolour", width: 1440, height: 900 },
      { src: "/projects/mario-carvalho/manifesto.png", alt: "The manifesto on a deep purple ground: escuta, coragem, direção, and 'Quatro formas de sustentar o viver'", width: 1440, height: 900 },
      { src: "/projects/mario-carvalho/clinica.png", alt: "The Clínica panel over the forest, with the other services as tabs and a visible pause control", width: 1440, height: 900 },
      { src: "/projects/mario-carvalho/projetos.png", alt: "Projects and teaching listed on paper, above 'Como Mario pode me ajudar?' and a drawn plant", width: 1440, height: 900 },
      { src: "/projects/mario-carvalho/temas.png", alt: "An index of the themes he works with, beside the Clínica description", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Read the deck, set the hard rules", body: "The brand deck was read slide by slide, and the council's publicity rules were confirmed with Mario before any design: no testimonials, no promised results, no prices." },
      { phase: "02", title: "Build directions, not mood boards", body: "Each candidate direction was a working lab on the real type and palette, so it could be judged in a browser rather than imagined." },
      { phase: "03", title: "Listen to the reactions", body: "Mario's reactions changed the direction more than once; each was recorded as a signal and answered with new studies rather than taken as a brief." },
      { phase: "04", title: "Draw the forest by one hand", body: "The Mata was redefined around one illustrator's habits after realistic textures read as low-effort, and drawn in SVG to those rules." },
    ],
    architecture: [
      { layer: "Scene", label: "Forest in WebGL with OGL", detail: "A framework-free engine drives the drawn forest; it pauses from a visible control and gives a still composition under reduced motion." },
      { layer: "Drawing", label: "SVG watercolour plates", detail: "Plants and stones placed by hand beside the text, never inside type." },
      { layer: "System", label: "Tokens on Tailwind v4 and shadcn/ui", detail: "Scoped colour surfaces, fluid type roles and motion tokens, shown on a design-system page." },
      { layer: "Checks", label: "Vitest and Playwright", detail: "Unit tests over the tokens and their contrast, and end-to-end runs against a production build." },
    ],
    features: [
      { title: "A crisis line on every page", body: "CVV 188 sits in the header of every page as a phone link, never behind the scene or a menu." },
      { title: "Calm by rule", body: "The forest's motion can be paused and the choice is remembered; visitors who ask for less motion get still drawings instead." },
      { title: "Value through restraint", body: "No prices, no testimonials and no promises: the site signals care through craft, as the council's rules and Mario both require." },
    ],
    challenges: [
      { title: "A scene that read as a cave", body: "An earlier water-and-stone scene felt, in Mario's words, like Plato's cave; the palette, type and texts stayed, and the scene was redrawn." },
      { title: "Drawn, not rendered", body: "Moss and photographs inside letters looked computer-generated; the fix was a set of rules for one illustrator's hand, applied to every drawing." },
      { title: "A brand colour that can't be text", body: "The brand's mustard measures 2.34:1 on light grounds, so it is used for drawings and accents only, never for text there." },
    ],
    links: [{ label: "Open the review link", href: "https://mario-carvalho.vercel.app/lab/site?gota=mata" }],
  },
  {
    slug: "mos-rio-2027",
    title: "MOS Rio 2027",
    tagline: "A festival site proposal where the page is a plaster wall, painted live in spray as you scroll",
    index: "24",
    year: "2026",
    role: "Art direction, definition and front-end development",
    timeline: "November 2026 — proposal presented, decision pending",
    team: "Solo design and development; proposed with Raios Create, intro artworks by Raios",
    description:
      "A one-page pitch of the proposed site for a Rio de Janeiro edition of Meeting of Styles, the international graffiti festival. The whole page is one plaster wall, and each section is painted live in a different graffiti hand as it scrolls into view.",
    problem:
      "The Rio edition was still being organised: dates, territory, artists and sponsors were open. The proposal had to make sponsors, artists and residents feel what the site would be, without promising anything that wasn't confirmed, and it had to hold up when presented live in a meeting.",
    approach:
      "A wall engine in Canvas 2D with hand-built letter skeletons paints every piece stroke by stroke, from sketch to fill, outline, shine and drips, when its section enters the screen. The text is set first and the paint never sits under it. Visitors can spray any free part of the wall. For the meeting there is a presenter mode, a link per guest that paints the guest's name, a 13-second intro of Raios's artworks, and a collective wall: a QR code opens a page on people's phones, and the names they write are painted on the big screen seconds later.",
    outcome:
      "Presented; the decision is pending. Alongside the pitch, the definition of the production site is complete: brand book, wall engine specification, content in Portuguese and English, architecture and implementation plan.",
    category: "sites",
    tags: ["Festival", "Generative Art", "Pitch"],
    stack: ["Next.js", "TypeScript", "React", "Canvas 2D", "AWS Lambda", "API Gateway", "DynamoDB"],
    visual: "wall",
    cover: {
      src: "/projects/mos-rio-2027/wall.png",
      alt: "MOS Rio 2027 pitch: a RIO graffiti piece in orange, pink and turquoise, sprayed on a plaster wall beside the title",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/mos-rio-2027/wall.png", alt: "The first screen: a RIO piece painted live on plaster beside 'Meeting of Styles Rio 2027. Um muro, muitas mãos.'", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/intro.png", alt: "The intro: one of Raios's artworks being sprayed full screen, with sound and skip controls", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/idea.png", alt: "'O site é um muro': a VOZ tag in black with an orange fill, and the rules of the wall beside it", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/structure.png", alt: "'Dez trechos, dez mãos': a grid of the ten sections, each previewed in its own graffiti hand", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/promises.png", alt: "'Nada prometido antes da hora': 2026 and 2027 tagged on the wall beside what the site says and never says", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/paint.png", alt: "'Pinte o muro': the visitor sprays the wall, with colour and pressure chosen in the brush panel", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/next-steps.png", alt: "'Do esboço ao muro pronto': the five steps to publication beside a yellow 27 throw-up on a black hill", width: 1440, height: 900 },
      { src: "/projects/mos-rio-2027/closing.png", alt: "The closing: a RUA piece in blue and pink with the credits painted underneath as letreiros", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Discovery from the festival's own history", body: "The Brazilian editions were traced through their published posts into a dated timeline and a list of facts, each with its source." },
      { phase: "02", title: "A complete definition", body: "Brand book, visual identity, wall engine, UX and motion, content in two languages, architecture and a task-by-task plan, written before the build." },
      { phase: "03", title: "The pitch runs the real engine", body: "Building the pitch on the specified engine found four defects in the spec, which were fixed there before any production code." },
      { phase: "04", title: "Built for the room", body: "A presenter mode, a per-guest link, a collective wall for the audience's phones, and a written script for the meeting." },
    ],
    architecture: [
      { layer: "Wall", label: "Canvas 2D engine", detail: "Letter skeletons, stroke order and paint layers; canvases live inside the sections, so the paint scrolls exactly with the page." },
      { layer: "Intro", label: "Artworks sprayed full screen", detail: "Raios's pieces, pre-cropped and compressed by a script, then buffed in grey; skipped under reduced motion." },
      { layer: "Crowd", label: "AWS HTTP API, Lambda, DynamoDB", detail: "Names from phones, one per phone every 15 seconds, expiring after a day; the screen polls only while the QR code is shown." },
      { layer: "Web", label: "Next.js", detail: "A one-page presentation in Portuguese, with sound only after the visitor turns it on." },
    ],
    features: [
      { title: "Painted, not animated", body: "Every letter comes out jet by jet in a graffiti writer's order, and the visitor can paint the wall too." },
      { title: "A link per guest", body: "A guest's name, in the wall's own letters, is painted under the RIO piece and thanked at the close." },
      { title: "The audience paints the wall", body: "Names written on phones in the room appear on the presenter's screen, painted one after another." },
    ],
    challenges: [
      { title: "Letters that collided", body: "Spacing letters by their nominal width made the R's leg hit the I; spacing by the distance between skeletons fixed it across every word on the wall." },
      { title: "Tags that ran off a phone", body: "Centred tags ran past narrow screens; a fit-and-shift rule now keeps every mark inside the stage." },
      { title: "Readable on rough plaster", body: "The contrast floor was measured on the worst pixel of the plaster texture, not its average, so the text passes everywhere on the wall." },
    ],
    links: [{ label: "Open the proposal", href: "https://mos-rio-proposal.vercel.app" }],
  },
  {
    slug: "lunares",
    title: "Lunares",
    tagline: "A photographer's world, painted into motion before the first photograph",
    index: "16",
    year: "2026",
    role: "Visual identity, motion and full-stack development",
    timeline: "November 2026 — live",
    team: "Solo delivery; photography by Luna",
    description:
      "A portfolio for Luna's photographs, with a painted opening sequence, gallery backgrounds that take their colours from the work, and an editorial rhythm that keeps each photograph whole.",
    problem:
      "The site needed a recognisable identity without turning the photographs into decoration. The opening could be expressive, but reaching the galleries had to stay simple, including for visitors who skip animation or prefer reduced motion. Publishing a new series also needed to work without editing code.",
    approach:
      "The identity starts with suminagashi ribbons that become a butterfly, a vortex, sun and moon, an eye and a lily, rendered as moving paint strokes in WebGL. That painted world continues behind the galleries, changing palette with each series and sweeping across page transitions. Photos follow aspect-aware rows with captions and chapters. Payload CMS owns the galleries and media; edits invalidate the site's cached gallery data.",
    outcome:
      "Live with four photographic series, an opening that plays once per session, painted page transitions, and a CMS for publishing galleries and photographs. Visitors can skip the intro, pause the moving paint, or browse with reduced motion. Photographs are served from S3 through CloudFront.",
    category: "sites",
    tags: ["Photography", "Motion Design", "CMS"],
    stack: ["Next.js", "TypeScript", "React", "WebGL / OGL", "Payload CMS", "PostgreSQL", "S3", "CloudFront"],
    visual: "photography",
    cover: {
      src: "/projects/lunares/galleries.png",
      alt: "Lunares gallery scene: a photograph from Cinelândia beside its title on a purple and red painted background",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/lunares/home.png", alt: "Dark mode: Lunares wordmark and the index of four photographic series", width: 1440, height: 900 },
      { src: "/projects/lunares/home-light.png", alt: "Light mode: the opening page on a pale painted ground", width: 1440, height: 900 },
      { src: "/projects/lunares/galleries.png", alt: "Dark mode: Cinelândia cover and metadata against purple and red paint", width: 1440, height: 900 },
      { src: "/projects/lunares/galleries-light.png", alt: "Light mode: the same Cinelândia gallery scene on a paper background", width: 1440, height: 900 },
      { src: "/projects/lunares/photographs-light.png", alt: "Light mode: the Cartazes chapter of Cinelândia, with photographs and captions", width: 1440, height: 900 },
      { src: "/projects/lunares/estrela-light.png", alt: "Light mode: A estrela brilhou gallery, with its title, caption and photograph count", width: 1440, height: 900 },
      { src: "/projects/lunares/angra-dark.png", alt: "Dark mode: the Angra dos Reis gallery and its painted palette", width: 1440, height: 900 },
      { src: "/projects/lunares/evelyn-dark.png", alt: "Dark mode: Os sete maridos de Evelyn Hugo gallery, with its introductory caption", width: 1440, height: 900 },
      { src: "/projects/lunares/about-dark.png", alt: "Dark mode: Luna's About page with her own words and Instagram link", width: 1440, height: 900 },
      { src: "/projects/lunares/about-light.png", alt: "Light mode: Luna's About page on a pale painted ground", width: 1440, height: 900 },
    ],
    video: {
      src: "/projects/lunares/walkthrough.mp4",
      poster: "/projects/lunares/galleries-light.png",
      caption: "A full tour of the live site: the opening animation, light and dark modes, paint pause and resume, all four galleries scrolled from beginning to end, chapter navigation, painted page transitions, and the About page. Silent walkthrough.",
    },
    process: [
      { phase: "01", title: "Find the visual language", body: "Marbled ribbons, thick paint strokes and a sequence of connected forms establish the identity before the gallery appears." },
      { phase: "02", title: "Carry the paint into the site", body: "The opening, gallery backgrounds and navigation share a painted language; each series brings its own palette." },
      { phase: "03", title: "Let the photographs set the rhythm", body: "Aspect ratios guide single and paired rows, with chapters and captions providing the structure around the images." },
      { phase: "04", title: "Make publishing independent", body: "Galleries, chapters, covers and photographs are edited in Payload, with cached public pages refreshed after changes." },
    ],
    architecture: [
      { layer: "Motion", label: "WebGL opening and painted ground", detail: "A timed sequence of paint strokes opens into a persistent background that responds to the current gallery." },
      { layer: "Web", label: "Next.js and React", detail: "Server-rendered gallery content, aspect-aware photo layouts and painted page transitions." },
      { layer: "Content", label: "Payload CMS and PostgreSQL", detail: "Galleries contain ordered chapters and photographs; publishing invalidates tagged gallery caches." },
      { layer: "Media", label: "S3 behind CloudFront", detail: "Display images and thumbnails are stored separately from the application and delivered through a CDN." },
    ],
    features: [
      { title: "An opening with a way through", body: "The intro plays once per session, has a visible skip button, and ends on Escape or when keyboard focus leaves it." },
      { title: "Paint that follows the work", body: "Each gallery has its own background palette, carried into the transition between pages." },
      { title: "A gallery Luna can maintain", body: "The CMS manages covers, photographs, captions and chapters without a code change or redeploy." },
    ],
    challenges: [
      { title: "Expressive motion, accessible browsing", body: "Reduced motion uses a brief still opening and a still painted ground. The moving background has its own pause control." },
      { title: "Keeping every photograph whole", body: "The layout uses image dimensions to arrange single photographs and pairs, preserving their proportions." },
      { title: "Publishing without stale galleries", body: "CMS edits revalidate the cached gallery data so the public pages follow the editorial changes." },
    ],
    links: [
      { label: "Visit website", href: "https://lunaresfotografados.vercel.app" },
    ],
  },
  {
    slug: "transit-pulse",
    title: "Transit Pulse",
    tagline: "A live public-transport map for Rio, honest about which data exists",
    index: "17",
    year: "2026",
    role: "Data platform and product engineering",
    timeline: "2026 — recorded demo live",
    team: "Solo",
    description:
      "A live map of Greater Rio's buses and BRT where every operator is shown as live, scheduled-only or no-public-data, fed by a resilient streaming pipeline that records each provider's response byte-for-byte before it ever draws a vehicle.",
    problem:
      "Rio has no single source for where its transit is. Three public SMTR paths cover the city's buses and BRT; the trains, metro, tram, ferries and intercity buses have no public machine-readable data at all. A naive map would paper over that — inventing positions, collapsing a failed fetch into 'no vehicles', or drawing a days-old parked snapshot as a moving bus.",
    approach:
      "One adapter per provider normalizes to a single canonical event; nothing downstream knows which provider it came from. Every response is written to an immutable raw log on S3 before anything is published, so the broker (Redpanda, 24-hour retention) is only a buffer and the database is a rebuildable projection. The API serves a snapshot from memory — it queries the database at most once per new minute, never per request — and the web app draws vehicles with MapLibre and deck.gl behind an amber letreiro that states live, stale or failed plainly. Coverage is shown in three honest tiers, and within 'live', 'no vehicles', 'fetch failed' and 'stale past five minutes' stay distinct, never zero.",
    outcome:
      "A recorded demo that keeps working with the live backend switched off: the real Rio map, line and bus exploration with the view held in the URL, colour-by-speed, static GTFS routes and stop lists for selected lines, and a time machine that scrubs the recorded hours and plays them at 1×/10×/60× with fading trails. The production raw log ships to S3 with checksum manifests, and a separate rebuild job writes the same tables as the live consumer, so a projection lost to a crash is reproduced exactly from the log.",
    category: "data",
    tags: ["Real-time", "Geospatial", "Data Pipeline"],
    stack: ["Go", "Redpanda", "TimescaleDB + PostGIS", "Next.js", "MapLibre", "deck.gl", "TypeScript", "AWS S3 + CloudFront"],
    visual: "transit",
    cover: {
      src: "/projects/transit-pulse/map.png",
      alt: "Transit Pulse replay: a MapLibre map of Greater Rio blanketed with buses and BRT at a busy midday minute, an amber letreiro reading REPLAY 12:00 · 2.080 ÔNIBUS, and an 'Agora' stats panel, labelled 'não é ao vivo'",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/transit-pulse/map.png", alt: "The replay map of Greater Rio at midday, the whole fleet on screen: buses (circles) and BRT (squares), the amber letreiro, and an 'Agora' panel with fleet stats — marked 'não é ao vivo'", width: 1440, height: 900 },
      { src: "/projects/transit-pulse/linha.png", alt: "Line 35 selected: its GTFS reference route from Terminal Madureira to Terminal Alvorada drawn on the map, with destination variants and a 25-stop list in the Linhas panel", width: 1440, height: 900 },
      { src: "/projects/transit-pulse/velocidade.png", alt: "The fleet coloured by speed, with the km/h legend (a ring means no speed reported), over the full line index in the Linhas panel", width: 1440, height: 900 },
      { src: "/projects/transit-pulse/tabela.png", alt: "The non-map alternative at /tabela: a table of vehicles in the recording — line, vehicle, mode, operator, age, speed and heading", width: 1440, height: 900 },
    ],
    video: {
      src: "/projects/transit-pulse/walkthrough.mp4",
      poster: "/projects/transit-pulse/map.png",
      caption: "A silent tour of the recorded demo at a busy midday minute — over two thousand buses and BRT across Greater Rio, shown in both light and dark — with its honest 'not live' letreiro: 60× playback through the recorded hours, the fleet coloured by speed, and line 324's static GTFS route and stops. Runs with the live backend switched off.",
    },
    process: [
      { phase: "01", title: "A truthful source inventory", body: "Every Rio operator checked against live sources: city buses (SPPO and the new Sistema RIO) and BRT are public through three keyless SMTR paths; rail, metro, tram, ferries and intercity buses have no public machine-readable data. The map says so rather than guessing." },
      { phase: "02", title: "One canonical event", body: "An adapter polls the ITS API one UTC minute at a time, stores each response byte-for-byte in the raw log, and publishes a single versioned event shape to Redpanda — the supplier made part of a vehicle's identity after two AVL suppliers were found reusing the same id." },
      { phase: "03", title: "Rebuildable projections", body: "A consumer writes positions and feed-status to TimescaleDB; a separate rebuild job replays the raw log into the same tables through the same code, idempotently, so live and rebuilt tables match. The API answers from an in-memory snapshot, never a per-request query." },
      { phase: "04", title: "The screen, and a time machine", body: "A full-bleed Rio map with the letreiro, line and bus panels whose view lives in the URL, static GTFS routes, a non-map table, and a timeline that scrubs and plays the recorded hours with fading trails — then a static replay exported to S3 and CloudFront that outlives the backend." },
    ],
    architecture: [
      { layer: "Ingest", label: "Go adapters", detail: "One adapter per provider, each emitting one canonical event; the raw provider response is written to S3 before anything is published." },
      { layer: "Broker", label: "Redpanda", detail: "Versioned topics for positions and feed-status; the broker is a 24-hour buffer, the raw log on S3 is the system of record." },
      { layer: "Storage", label: "TimescaleDB + PostGIS", detail: "A positions hypertable and a feed-status table; the live consumer and the rebuild job share one idempotent, order-independent write path." },
      { layer: "Serve", label: "Go API + Next.js", detail: "The API answers from an in-memory snapshot refreshed at most once per minute; the web app draws it with MapLibre and deck.gl, with a static replay on CloudFront." },
    ],
    features: [
      { title: "Honest coverage, in three tiers", body: "Every operator is live, scheduled-only or no-public-data; within live, 'no vehicles', 'fetch failed' and 'stale past five minutes' are each shown as themselves, never collapsed into zero." },
      { title: "A time machine over recorded hours", body: "Scrub the last hours and play them at 1×/10×/60× with fading trails; the playhead minute lives in the URL, and 'Só posições reais' turns off the interpolation between real fixes." },
      { title: "A replay that outlives the backend", body: "The deployed demo runs entirely from a compact, checksum-pinned export on S3 and CloudFront — the live pipeline can be switched off and the recording still plays." },
    ],
    challenges: [
      { title: "The same bus reported twice", body: "Two AVL suppliers reported the same SPPO vehicle id from different devices — 3,114 colliding (vehicle, time) pairs with different positions. Resolved by making the supplier part of a vehicle's identity, so neither fix is silently dropped." },
      { title: "A timestamp that lied about its zone", body: "The legacy SPPO feed stamps positions with a 'Z' that is not UTC — it is São Paulo time. Each source's clock is converted explicitly to real UTC in the adapter, so the time machine scrubs the right minute." },
      { title: "'Real-time' over polled sources", body: "Nothing is pushed; the adapter polls one minute at a time and the map interpolates between the real fixes. The product says so plainly — the honesty is the feature, and the streaming rigour lives in the pipeline." },
    ],
    links: [
      { label: "Open the recorded demo", href: "https://transit-pulse-tau.vercel.app/replay" },
      { label: "View source", href: "https://github.com/BenitoPedro13/transit-pulse" },
    ],
  },
  {
    slug: "plexus",
    title: "Plexus",
    tagline: "The edit made by hand on one photo is the exact pipeline that runs across five hundred",
    index: "18",
    year: "2026",
    role: "Solo architecture and full-stack development",
    timeline: "2026 — feature-complete case study",
    team: "Solo",
    description:
      "An extensible media-processing engine with a non-destructive, WebGPU photo editor on top, built so the recipe assembled by hand on a single image is the exact pipeline definition a Go worker runs, unmodified, across a whole folder — live preview in the browser, full-resolution execution on the backend, one data structure behind both.",
    problem:
      "A fixed pipeline — upload, one transformation, download — is a demo, not infrastructure. Nothing in the portfolio behaved like a general-purpose, extensible media engine: the kind of thing a Cloudinary or a Zapier-for-media actually has to solve. And engineering-first tools like that usually expose their internals — queues, jobs, DAGs — directly in the interface, which reads as powerful to their author and unapproachable to the person dragging a slider.",
    approach:
      "Plexus is built around one idea: an edit made by hand on a single photo and a batch pipeline definition are the same data structure. Every editor control writes to a small ordered list of processor-and-parameter steps — a recipe — instead of touching a pixel. That recipe previews live in the browser over WebGPU (with a WebGL2 fallback), and the identical recipe is what a Go worker executes, unmodified, whether it is one image or five hundred. NestJS owns the pipeline DAG resolution and the job state machine; Go owns the CPU-bound ffmpeg and libvips work; NATS JetStream is the one piece of infrastructure behind both job dispatch and the real-time progress stream the front-end subscribes to.",
    outcome:
      "A working system where dropping a photo into the editor and dragging Light, Color and Sharpen feels instant with no server round-trip, and 'apply to batch' runs that exact recipe as a real DAG pipeline across a whole folder — with live per-step progress and no worker able to silently lose a job. The gRPC plugin contract, which lets a third party add a processor in any language without touching the core, is deliberately phased last because it is additive to an already-working engine, not a dependency of it.",
    category: "product",
    tags: ["Media Pipeline", "WebGPU", "Distributed Systems"],
    stack: ["Next.js", "TypeScript", "NestJS", "Go", "WebGPU / WebGL2", "NATS JetStream", "PostgreSQL", "MinIO"],
    visual: "pipeline",
    cover: {
      src: "/projects/plexus/editor-with-image.png",
      alt: "Plexus editor with an image loaded, the Light / Color / Sharpen controls on the right and a live WebGPU preview of the current recipe",
      width: 1440,
      height: 803,
    },
    screenshots: [
      { src: "/projects/plexus/home.png", alt: "Plexus home — drop a file, or choose photo, video or audio to start", width: 1440, height: 781 },
      { src: "/projects/plexus/quick-actions.png", alt: "The quick-actions menu: photo, video and audio entry points", width: 1440, height: 800 },
      { src: "/projects/plexus/photo-actions.png", alt: "Photo quick actions — edit, convert, or compress", width: 1440, height: 715 },
      { src: "/projects/plexus/video-actions.png", alt: "Video quick actions — shrink, convert, or extract audio", width: 1440, height: 705 },
      { src: "/projects/plexus/audio-actions.png", alt: "Audio quick actions — convert to MP3, WAV or AAC", width: 1440, height: 696 },
      { src: "/projects/plexus/editor-empty.png", alt: "The non-destructive editor before an image is loaded", width: 1440, height: 800 },
      { src: "/projects/plexus/editor-with-image.png", alt: "The editor with an image loaded, previewing the recipe live over WebGPU", width: 1440, height: 803 },
      { src: "/projects/plexus/jobs.png", alt: "The jobs page — batch runs in progress and completed, with per-step progress", width: 1440, height: 804 },
    ],
    process: [
      { phase: "01", title: "Core pipeline engine", body: "The orchestrator, one Go worker type, Postgres and NATS — linear pipelines only, with built-in resize, convert and compress processors for image, video and audio. No editor yet; the point was proving a job could be dispatched, run and tracked reliably." },
      { phase: "02", title: "Editor MVP", body: "The non-destructive recipe model, the WebGPU/WebGL2 live-preview renderer, and the curated composite sliders — Light, Color, B&W, Sharpen, Crop — with synchronous export. Shippable as its own milestone, independent of the batch machinery." },
      { phase: "03", title: "Real DAGs, realtime and Apply to Batch", body: "Presigned MinIO upload, the shared recipe package, an SSE progress stream off the same NATS events, and branching, parallel DAG resolution — the point where 'edit once, apply to five hundred files' became a real button instead of an architectural claim." },
      { phase: "04", title: "Plugin system — not started", body: "The gRPC plugin contract that lets a third party add a new processor in any language without touching the core. Phased last on purpose: it is additive to an already-working engine, not something the engine depends on." },
    ],
    architecture: [
      { layer: "Client", label: "Next.js + WebGPU/WebGL2 editor", detail: "Upload, dashboard, live progress and the in-browser non-destructive preview renderer — no pixel ever leaves the browser during editing, only the recipe." },
      { layer: "API", label: "NestJS orchestrator", detail: "Auth, pipeline DAG resolution and the job state machine: queued, running, partial, complete or failed." },
      { layer: "Async", label: "NATS JetStream", detail: "A persistent, replayable event log backing both job dispatch to workers and the SSE progress stream to the browser — one piece of infrastructure doing two jobs." },
      { layer: "Workers", label: "Go worker pool", detail: "ffmpeg and libvips-backed built-in processors, horizontally scalable, executing the same recipe at full resolution for export and batch runs." },
      { layer: "Storage", label: "PostgreSQL + MinIO", detail: "Drizzle-managed jobs, pipelines, recipes and plugin registry in Postgres; presigned-URL upload and download through MinIO so the API never proxies large files." },
    ],
    features: [
      { title: "Non-destructive recipe editing", body: "Every control — crop, light, color, sharpen — writes recipe parameters, never pixels. Undo and redo are just recipe history." },
      { title: "Live WebGPU preview", body: "Slider drags render in the browser with no server round-trip, falling back to WebGL2 where WebGPU is unavailable." },
      { title: "Apply to Batch", body: "The recipe built by hand on one photo runs, unmodified, as a pipeline across an entire folder of files." },
      { title: "Real-time job progress", body: "Per-step progress over SSE, driven off the same NATS event stream used for dispatch, not a separate polling loop." },
    ],
    challenges: [
      { title: "Preview-to-export fidelity drift", body: "The browser's WebGPU approximation and the Go server's ground-truth render must agree closely enough that export never surprises. Drift per composite control is measured numerically against a bound and enforced by a test, not checked by eye." },
      { title: "Crash-safe job dispatch", body: "A worker killed mid-job must not silently drop it. JetStream's persistence, plus explicit ack and heartbeat handling, means another replica picks the message back up instead of the job vanishing." },
      { title: "A language boundary that stays a contract", body: "With Go and TypeScript on either side of gRPC, NATS subjects and a shared Postgres schema, the boundary is easy to let dissolve into ad-hoc JSON. The recipe schema has exactly one canonical definition, and everything else imports or generates from it." },
    ],
    links: [
      { label: "View source", href: "https://github.com/BenitoPedro13/plexus" },
    ],
  },
  {
    slug: "reelcast",
    title: "Reelcast",
    tagline: "One upload, several video qualities, and a player that adapts to the connection",
    index: "20",
    year: "2026",
    role: "Solo architecture and development",
    timeline: "2026 — local streaming case study",
    team: "Solo",
    description:
      "An on-demand video platform that turns an uploaded file into an adaptive HLS stream. Go and ffmpeg produce the renditions; an hls.js player selects the quality the connection can sustain.",
    problem:
      "Adaptive streaming is easy to use and harder to build. This project follows the entire path from an uploaded file to aligned video segments, reliable background jobs and a browser player that can change quality during playback.",
    approach:
      "The browser uploads directly to object storage through a presigned URL. NestJS records metadata and queues a BullMQ job. A TypeScript consumer holds the job lock while a Go process runs ffprobe and ffmpeg, generating an HLS ladder and thumbnail. Four-second keyframes align the renditions so hls.js can switch between them.",
    outcome:
      "Upload, transcoding, browsing and playback work locally with PostgreSQL, Redis and MinIO. The worker's documented tests cover aligned segments, video bitrate within ±15% of target and retry after a worker is killed. The screenshots show a generated 75-second test clip, including Auto and manually selected 360p playback.",
    category: "product",
    tags: ["Video Streaming", "HLS / ABR", "Go + ffmpeg"],
    stack: ["Next.js", "NestJS", "Go", "ffmpeg", "hls.js", "BullMQ / Redis", "PostgreSQL", "S3 / MinIO"],
    visual: "streaming",
    cover: {
      src: "/projects/reelcast/watch.png",
      alt: "Reelcast playing a generated test clip at 720p, with Auto quality selected and the 720p, 480p and 360p renditions listed below",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/reelcast/upload.png", alt: "The Reelcast upload form with title, description and a video file picker", width: 1440, height: 900 },
      { src: "/projects/reelcast/processing.png", alt: "A submitted video's status moving through uploading, queued, processing and ready without a page reload", width: 1440, height: 900 },
      { src: "/projects/reelcast/browse.png", alt: "The Reelcast browse page listing a ready video with its generated thumbnail", width: 1440, height: 900 },
      { src: "/projects/reelcast/watch-low.png", alt: "The same generated clip playing with the quality selector set manually to 360p", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Keep the pipeline focused", body: "One product flow: upload a source, produce the renditions, play the result. The editor and general processing tools belong to the separate Plexus project." },
      { phase: "02", title: "Define the service boundary", body: "The queue message carries videoId and sourceKey. Shared video and rendition records connect the TypeScript services to the Go worker." },
      { phase: "03", title: "Align the segments", body: "Generate all renditions in one ffmpeg pass, force a keyframe every four seconds and handle source videos with no audio track." },
      { phase: "04", title: "Show progress without a reload", body: "After the direct upload, a completion request queues the job. The browser polls its status until the player is ready." },
      { phase: "05", title: "Test the failure path", body: "The worker test suite kills the Go child during an encode and checks that BullMQ retries the job to completion." },
    ],
    architecture: [
      { layer: "Client", label: "Next.js + hls.js", detail: "Browse, direct uploads, status polling and adaptive playback." },
      { layer: "API", label: "NestJS API", detail: "Stores metadata, issues upload URLs and queues transcoding jobs." },
      { layer: "Queue", label: "Redis + BullMQ", detail: "Retries, backoff and stalled-job recovery outside the HTTP request path." },
      { layer: "Queue consumer", label: "TypeScript job-lock shim", detail: "Holds the BullMQ lock and starts the Go transcoder as a child process." },
      { layer: "Transcoder", label: "Go + ffmpeg", detail: "Probes the source, encodes the HLS ladder, uploads the output and updates video status." },
      { layer: "Storage + DB", label: "Object storage + PostgreSQL", detail: "MinIO serves manifests, segments and thumbnails locally. Drizzle manages video and rendition records in PostgreSQL." },
    ],
    features: [
      { title: "Adaptive bitrate playback", body: "hls.js selects the rendition according to bandwidth; the quality selector also supports manual playback checks." },
      { title: "Aligned quality levels", body: "Forced keyframes keep four-second segment boundaries consistent across the ladder." },
      { title: "Non-blocking uploads", body: "Presigned uploads send the file directly to storage without passing through the API." },
      { title: "Recoverable background jobs", body: "BullMQ retries interrupted work instead of relying on a single long-running HTTP request." },
    ],
    challenges: [
      { title: "Segment boundaries affect playback", body: "Natural keyframes produced uneven 4.8s and 3.2s segments. Forcing keyframes every four seconds made the rendition boundaries match." },
      { title: "Measure the video stream", body: "Audio and MPEG-TS overhead made 360p appear 19% above its bitrate target. Probing only video packets separated encoder accuracy from packaging overhead." },
      { title: "Separate queue locks from media work", body: "A small TypeScript consumer keeps BullMQ's delivery semantics while Go handles the CPU-intensive encoding work." },
    ],
    links: [
      { label: "View source", href: "https://github.com/BenitoPedro13/reelcast" },
    ],
  },
  {
    slug: "apuracao-2026",
    title: "Apuração 2026",
    tagline: "Brazil's election night, recorded file by file so the count can be replayed",
    index: "15",
    year: "2026",
    role: "Architecture, data engineering and front-end",
    timeline: "Ongoing — 1st round live, 2nd round 25 October",
    team: "Solo delivery",
    description:
      "A live vote-count dashboard for Brazil's 2026 elections, built on the TSE's official signed results feed, with a recorder that keeps every version of every file and a static site that never touches the backend.",
    problem:
      "The TSE publishes the count as signed files on a CDN that overwrites them every minute; once the night is over, the history is gone. A dashboard on election night also has to survive a viral spike unattended, and every number on it has to be checkable against the official source rather than trusted.",
    approach:
      "A recorder on Fargate polls the feed under a self-imposed ceiling of 100 requests a second, keeps each signed file byte for byte in an Object-Lock bucket addressed by its hash, and holds a lease in S3 so two recorders can't both write. A projector folds that log into immutable views with a pure function, so the published data can be rebuilt from scratch at any time. Readers only ever hit static files behind a CDN. A fake TSE replays the captured 1st round at twenty times speed for end-to-end rehearsals.",
    outcome:
      "The recorder has been live on AWS since 8 October and captured the 1st round. The site shows president and governor results with a municipality map, a legislative archive with hemicycles, and an archive of every presidential election since 1994, municipality by municipality, organised as questions. The 2nd round is recorded live on 25 October.",
    category: "data",
    tags: ["Data Engineering", "Dashboard", "AWS"],
    stack: ["TypeScript", "Next.js", "AWS CDK", "ECS Fargate", "S3", "CloudFront", "TanStack Query", "Turborepo"],
    visual: "election",
    cover: {
      src: "/projects/apuracao-2026/presidente.png",
      alt: "Apuração 2026 president view: headline result, a municipality map of Brazil and results by region",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/apuracao-2026/presidente.png", alt: "President, 1st round final: headline, municipality choropleth with state labels, results by region", width: 1440, height: 900 },
      { src: "/projects/apuracao-2026/governadores.png", alt: "Governors: a tile per state, the closest races, a map by state and the selected race's detail", width: 1440, height: 900 },
      { src: "/projects/apuracao-2026/historico.png", alt: "Presidential elections 1994–2022 as questions: how your town voted, who won each election", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Read the feed before designing", body: "How the TSE's files are signed, cached and replaced was measured and written up first; capacity numbers came from those measurements, not guesses." },
      { phase: "02", title: "Record first", body: "The recorder went live on AWS days before the 1st round, so the night was captured even before the site was finished." },
      { phase: "03", title: "Rehearse on the real night", body: "The captured round replays through a fake TSE with the CDN's caching semantics, recorder and projector included, at twenty times speed." },
      { phase: "04", title: "Answer questions, not tables", body: "The 1994–2022 archive is organised as questions a reader actually asks, with every calculated number marked as ours and explained on hover." },
    ],
    architecture: [
      { layer: "Ingest", label: "Recorder on Fargate", detail: "Conditional requests under a rate ceiling; an unchanged cycle costs about one request a second." },
      { layer: "Log", label: "S3 with Object Lock", detail: "Every signed version stored by hash, retained; the source of truth for everything downstream." },
      { layer: "Views", label: "Projector, a pure fold", detail: "Immutable published views, rebuildable from the raw log with one command." },
      { layer: "Web", label: "Next.js static export", detail: "Served from S3 behind a CDN; a spike can't reach ingestion and a stall can't take the site down." },
    ],
    features: [
      { title: "Provably faithful", body: "Every number traces to a TSE-signed file that was stored, and anyone can check the signature." },
      { title: "No projections", body: "No forecasts, no calls and no interpolation between observed versions; a gap in the record is shown as a gap." },
      { title: "Ours versus theirs", body: "Percentages are the TSE's own; anything calculated here is underlined and explains itself." },
    ],
    challenges: [
      { title: "History the source deletes", body: "The TSE keeps only the latest state of each file, so the minute-by-minute count exists only if it was recorded while it happened." },
      { title: "A rehearsal signed with a fake key", body: "Replayed files need valid signatures; they're signed with a throwaway key that the recorder and projector refuse to accept against a production bucket." },
      { title: "Archive files that change underneath you", body: "The TSE regenerated a 2022 archive with its rows reordered, so content identity was redefined to ignore row order and rebuilt from the archived copy." },
    ],
    links: [
      { label: "Open dashboard", href: "https://apuracao26-pub-860897618882.s3.sa-east-1.amazonaws.com/index.html" },
      { label: "View source", href: "https://github.com/BenitoPedro13/apuracao-2026" },
    ],
  },
  {
    slug: "dove-language",
    title: "Dove Lesson Studio",
    tagline: "Volunteer teachers type a lesson and get branded slides and a handout",
    index: "13",
    year: "2026",
    role: "Brand system, product design and engineering",
    timeline: "September 2026 — v1 live",
    team: "Solo delivery",
    description:
      "A free tool for The Dove Language, a Discord community of about 4,600 people learning languages together: type a lesson, get 16:9 slides for the voice classroom and an A4 study handout as PDFs. Plus Airmail, the community's design system.",
    problem:
      "Lessons were hand-built in Canva, 58 slides for a single beginner session. The teaching was already solid and very regular, about a dozen repeating patterns, but every deck was laid out by hand. The teachers are volunteers, so a tool that is merely prettier than Canva and not faster won't be used.",
    approach:
      "The patterns became blocks and the lesson became data: one schema defines it, types are inferred from it, and it validates imported files. A pure pagination function splits blocks into slides, numbers sections and derives the cover and answer keys; the preview measures every slide and warns rather than clipping. Slide and handout components are pure, so the editor preview, the print routes and the design-system page render the same code. The browser's print engine makes the PDFs, and slides are sized in container units so one slide is exact at 1920 pixels and correct at 320.",
    outcome:
      "Studio v1 works end to end: landing, editor with live preview, autosave to the device, a lesson file to share, slide and handout PDFs, and the design system rendered live from the real templates. Airmail 0.1 is proposed and awaiting review by Dove's staff.",
    category: "product",
    tags: ["Product", "Design System", "Education"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "zod", "IndexedDB"],
    visual: "lesson",
    cover: {
      src: "/projects/dove-language/home.png",
      alt: "Dove Lesson Studio landing: 'Make your lesson. We'll make it look like Dove.' beside a cover slide and a vocabulary slide",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/dove-language/home.png", alt: "Landing page with the three steps and a live cover and vocabulary slide from the example lesson", width: 1440, height: 900 },
      { src: "/projects/dove-language/studio.png", alt: "The studio: block list, lesson settings and the live slide preview", width: 1440, height: 900 },
      { src: "/projects/dove-language/brand.png", alt: "The design system page: four kinds of slide by colour and word, and the type chosen for readers still learning", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Audit the real deck", body: "A 58-slide session was read slide by slide; the pedagogy was kept, only the layout work was taken away." },
      { phase: "02", title: "A system with one idea", body: "Every lesson is a letter between two languages: a flight path, a stamp, a postmark and paper, and nothing else is decoration." },
      { phase: "03", title: "The lesson is data", body: "A schema, a pure pagination function and pure renderers, so preview, print and documentation can't disagree." },
      { phase: "04", title: "No backend on purpose", body: "Drafts autosave on the device and travel as files, because accounts would mean a login before anyone saw the value." },
    ],
    architecture: [
      { layer: "Schema", label: "zod lesson model", detail: "Types inferred, imports validated; a target language plus up to two translations." },
      { layer: "Layout", label: "paginate()", detail: "Blocks to slides by estimated height, with a measured overflow warning in the preview." },
      { layer: "Render", label: "Pure slide and handout components", detail: "One renderer for the studio, the print routes and the design-system page." },
      { layer: "Output", label: "The browser's print engine", detail: "Per-route page size, real selectable text, no server and no uploaded images." },
    ],
    features: [
      { title: "Faster than the old way", body: "Teachers write content in their language and the translations; the deck lays itself out." },
      { title: "Any script", body: "Fallback faces for Japanese, Korean, Chinese, Arabic, Hebrew, Devanagari and Thai, and right-to-left lessons." },
      { title: "Colour is never the only signal", body: "Each kind of slide carries a word as well as a colour, and every text pair was measured against AA." },
    ],
    challenges: [
      { title: "Never clip a lesson", body: "Height estimates can be wrong for unusual scripts, so the preview measures every rendered slide and warns instead of silently cutting teaching material." },
      { title: "A slide with no width in print", body: "The first PDF export rendered every slide at zero pixels; the print deck needed an explicit width, which also removed a trailing blank page." },
    ],
    links: [
      { label: "Open the studio", href: "https://dove-language.vercel.app" },
      { label: "View source", href: "https://github.com/BenitoPedro13/dove-language" },
    ],
  },
  {
    slug: "renewable-pulse",
    title: "Renewable Pulse",
    tagline: "A live instrument panel for renewable electricity, built only on real grid data",
    index: "12",
    year: "2026",
    role: "Data platform and product engineering",
    timeline: "Ongoing — live",
    team: "Solo",
    description:
      "A live dashboard of how much electricity already comes from renewables, starting with Brazil's hydro-heavy grid and comparing it with Europe and the USA, fed by a failure-resistant streaming pipeline over real public data.",
    problem:
      "Grid operators publish generation data, but in different formats, cadences and units: Brazil's ONS by plant and hour, ENTSO-E in 15 to 60-minute series for European zones, the EIA hourly for the USA. Turning that into one comparable, trustworthy picture means a pipeline that survives bursty batches, malformed rows and replays, without ever filling a gap with invented numbers.",
    approach:
      "A Go ingestion edge polls each source and normalizes it to one canonical event schema; Redpanda carries the events to idempotent TypeScript consumers that write to TimescaleDB, keyed on source, zone, asset, metric and timestamp, with a dead-letter queue and bounded backpressure. A separate live consumer fans readings out over WebSocket to the Next.js dashboard. The README states plainly that the sources are polled, not pushed: the real-time character comes from the pipeline, not the data.",
    outcome:
      "Live, with Brazil, Europe and USA deep-dives, a plant registry map, country comparison and a pipeline-health panel showing the dead-letter queue and the last successful poll per source. The ONS spine ingested 366,336 real plant/hour readings with zero duplicates on replay.",
    category: "data",
    tags: ["Data Pipeline", "Dashboard", "Real-time"],
    stack: ["Go", "Redpanda", "TimescaleDB", "TypeScript", "Fastify", "Next.js", "Zod"],
    visual: "grid",
    cover: {
      src: "/projects/renewable-pulse/dashboard.png",
      alt: "Renewable Pulse dashboard: Brazil's renewable share at 87%, generation mix over time and by region",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/renewable-pulse/dashboard.png", alt: "Brazil deep-dive: renewable share, generation mix by time and by region, average by hour of day", width: 1440, height: 900 },
      { src: "/projects/renewable-pulse/usa.png", alt: "Top real plants and the USA deep-dive across seven regional grid operators", width: 1440, height: 900 },
      { src: "/projects/renewable-pulse/pipeline-health.png", alt: "Country comparison and the pipeline-health panel: dead-letter queue depth and last successful poll per source", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "The ONS spine", body: "Go poller, Redpanda, a persist consumer and TimescaleDB, live-verified end to end on real Brazilian plant data." },
      { phase: "02", title: "Reliability as a feature", body: "Idempotent upserts, a dead-letter queue for malformed events and bounded backpressure, each verified, not assumed." },
      { phase: "03", title: "Europe and the USA", body: "ENTSO-E pollers across six zones and the EIA for the US48 and seven regional grid operators, normalized to the same schema." },
      { phase: "04", title: "The live dashboard", body: "Deep-dives per region, a plant map, volatility charts and a pipeline-transparency panel, with data prefetched on the server for real edge caching." },
    ],
    architecture: [
      { layer: "Ingest", label: "Go pollers", detail: "One canonical event schema, hand-mirrored from the Zod contracts the TypeScript side uses." },
      { layer: "Broker", label: "Redpanda", detail: "Partitioned topics with independent consumer groups for persistence and live fan-out." },
      { layer: "Storage", label: "TimescaleDB", detail: "Idempotent writes and an hourly continuous aggregate for the charts." },
      { layer: "Serve", label: "Fastify REST + WebSocket", detail: "The dashboard reads REST through TanStack Query and live readings over a socket." },
    ],
    features: [
      { title: "Only real data", body: "Every reading traces back to an ONS, ENTSO-E or EIA response; a missing source shows as missing, never as a plausible number." },
      { title: "Replays don't duplicate", body: "Writes are keyed on source, zone, asset, metric and timestamp, so re-ingesting a batch changes nothing." },
      { title: "The pipeline shows its own health", body: "Dead-letter depth, consumer lag and the last successful poll per source are on the dashboard, not hidden in logs." },
    ],
    challenges: [
      { title: "Being honest about 'real-time'", body: "None of the sources stream; ONS republishes its plant file twice a day. The product says so, and the streaming standard is in the pipeline's engineering instead." },
      { title: "A backfill that filled the disk", body: "The full-depth ONS backfill outgrew the database volume during live operation; the volume was resized and the incident recorded with recommendations for the next backfill." },
      { title: "Years in a different file layout", body: "ONS switched to per-month files in 2022, so the backfill broke on earlier years until the year-file case was handled and the pilot chunk ran clean." },
    ],
    links: [
      { label: "Visit live dashboard", href: "https://renewable-pulse.vercel.app" },
      { label: "View source", href: "https://github.com/BenitoPedro13/renewable-pulse" },
    ],
  },
  {
    slug: "flora",
    title: "Flora",
    tagline: "An operations console for regenerative farming, built on a real satellite pipeline",
    index: "06",
    year: "2026",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Solo delivery",
    description:
      "A farm operations console where a scheduled worker — never the app itself — asks satellites for ten different plant-health readings per field, so a farmer opens a map and sees exactly which corner of which field is stressed, backed by real Sentinel-2 imagery.",
    problem:
      "A first version of this idea existed already, built on Google Earth Engine — but Earth Engine only ships Python and JavaScript bindings, and it's a research compute platform, not an imagery API, which made it slow and awkward to build a real product on. Beyond that starting point: a smaller regenerative farm has no in-house GIS or remote-sensing expertise, but still needs to know which part of which field is stressed, this week, without walking every hectare.",
    approach:
      "The whole system is rebuilt around one invariant: no request ever calls the satellite provider. A NestJS worker polls Copernicus's Data Space Ecosystem on a schedule, decodes the returned imagery, computes ten spectral indices from a single Process API call, and writes pre-rendered PNGs to object storage plus rows to Postgres. The API — a separate NestJS service — only ever reads Postgres and Redis, a split enforced by an actual test. Every tenant table sits behind PostGIS row-level security and a repository-level filter, checked by a cross-tenant suite that asserts a 404, never a 403, on another org's data.",
    outcome:
      "A working spine — register a field, watch a real stress zone appear from real Sentinel-2 data, act on it as a task — plus a home dashboard scored by a sourced formula, a ten-index spectral switcher, and a weather screen. Several of the sharpest bugs never showed up in a code review: they only appeared once a manual refresh ran against a real Copernicus account and a real field boundary, and got fixed the same way — by looking at what actually rendered.",
    category: "product",
    tags: ["Geospatial", "Multi-tenant SaaS", "Satellite Data"],
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL + PostGIS",
      "Drizzle ORM",
      "BullMQ + Redis",
      "Mapbox GL JS",
      "Sentinel Hub (CDSE)",
    ],
    visual: "geospatial",
    cover: {
      src: "/projects/flora/stress-ndmi.png",
      alt: "Flora Crop Stress screen reading NDMI over a real field boundary on a Mapbox satellite basemap",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/projects/flora/home.png",
        alt: "Flora home dashboard with Regeneration Score, planting productivity, and crops stocked",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/flora/fields.png",
        alt: "Flora Fields screen with field cards and a Mapbox satellite basemap",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/flora/stress-ndvi.png",
        alt: "Flora Crop Stress screen reading Contrasted NDVI over a real field boundary",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/flora/stress-reci.png",
        alt: "The same field switched to RECI, a red-edge chlorophyll index",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/flora/tasks.png",
        alt: "Flora Tasks board with a real drag-and-drop Kanban",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/flora/weather.png",
        alt: "Flora Weather screen with six instrument cards over Open-Meteo data",
        width: 1440,
        height: 900,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Foundations, schema, tenancy",
        body: "A pnpm/Turborepo monorepo, a Drizzle + PostGIS schema for ten domain tables with composite foreign keys, and identity with RLS enforced twice before any product screen existed.",
      },
      {
        phase: "02",
        title: "The spine: Fields → Crop Stress → Tasks",
        body: "Field CRUD and boundary drawing on a Mapbox map, then the satellite write path (a CDSE HTTP client, a decode-to-PNG raster pipeline, a BullMQ per-field scheduler), then the screen that reads it, and finally a Kanban task board with a real @dnd-kit drag.",
      },
      {
        phase: "03",
        title: "Ten spectral indices",
        body: "Widened the pipeline from one scheduled index to ten in a single Process API call — verified live to cost 4.667 Processing Units against a 4.0 baseline, since output count turns out to be free and only the input bands matter.",
      },
      {
        phase: "04",
        title: "Home dashboard and weather",
        body: "Daily rollups, a Regeneration Score built from AAFC's published agri-environmental performance index instead of an invented composite, and an Open-Meteo weather screen with six instrument cards.",
      },
    ],
    architecture: [
      {
        layer: "Web",
        label: "Next.js App Router",
        detail: "AlignUI shell, Mapbox map, Recharts — reads only Postgres-backed API endpoints, never a satellite provider directly.",
      },
      {
        layer: "API",
        label: "NestJS",
        detail: "A separate service from the web app, reading only Postgres and Redis — enforced by a test, not a convention.",
      },
      {
        layer: "Worker",
        label: "NestJS standalone + BullMQ",
        detail: "The only service allowed to call Sentinel Hub — a scheduled per-field job, not a request handler.",
      },
      {
        layer: "Data",
        label: "PostgreSQL 16 + PostGIS 3.4",
        detail: "Drizzle ORM with a custom geography type; every tenant table behind RLS and a repository filter, both.",
      },
    ],
    features: [
      {
        title: "Ten-index spectral switcher",
        body: "NDVI, NDRE, EVI, MSAVI, RECI, MCARI, a labelled PRI proxy, NDMI, NDWI, and VSDI, each with its own colour ramp — and an honest disabled state for the ones this pipeline can't produce yet.",
      },
      {
        title: "Real stress-zone detection",
        body: "A raster overlay clipped to the field's true polygon boundary via its imagery's own 'no data' class, with grouped detections and a popover wired to real task mutations.",
      },
      {
        title: "Tenancy enforced twice",
        body: "Row-level security and a repository filter on every tenant table, checked by a cross-tenant suite asserting a 404, never a 403, against real RLS.",
      },
    ],
    challenges: [
      {
        title: "A missing header that looked like an auth failure",
        body: "No `Accept: application/tar` on the Process API request meant Copernicus silently returned a bare TIFF instead of the requested archive, and the parser's own error read exactly like a token problem — only testing against the real, live account surfaced the actual cause.",
      },
      {
        title: "A masking bug two indices had and eight didn't",
        body: "Eight of ten spectral indices are NDVI-shaped ratios, where a masked pixel naturally produces `NaN` outside the field boundary. Two indices with no division in their formula evaluated to a real, in-range number instead, painting a rectangle where a field polygon should have been — fixed by masking on the imagery's own 'no data' class instead of a formula side-effect.",
      },
      {
        title: "A synthetic seed that never clipped to a real boundary",
        body: "The satellite seed script filled its field's entire bounding-box rectangle with valid pixels, since a synthetic raster has no reason to know the field's real, non-rectangular boundary. Found by looking at a rendered field, not by inspecting the script.",
      },
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/flora",
      },
    ],
  },
  {
    slug: "art-hur",
    title: "ART'hur",
    tagline: "A portfolio built as one authored scene, not a scrolling page",
    index: "05",
    year: "2026",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Solo delivery",
    description:
      "A motion-led portfolio and living archive for a visual director, where one centered stage morphs between projects instead of presenting them as a scrollable grid.",
    problem:
      "The starting point was a Next.js and Payload CMS foundation wearing a literal macOS desktop skin — wallpaper, dock, icons, window chrome. It behaved like software demoing itself, not like an archive of a director's actual work, and a generic template grid could never carry the specific rhythm of motion-forward, culturally fluent work.",
    approach:
      "The CMS, data model, and Next.js foundation stayed. Everything public-facing was rebuilt around a studied 'Marked Frequencies' direction: one fixed, centered project stage where image, atmosphere, title, and metadata morph in place, advanced by a single wheel notch or short touch gesture instead of an open carousel. A dashed white route and a hand-authored 15-frame walking glyph carry the sense of motion instead of a generic loader, and the app cuts between two surfaces — a dark 'room' for media routes and a light 'sheet' for reading — with no cross-fade.",
    outcome:
      "A live archive with five real projects, each carrying production metadata instead of filler copy, where the desktop-simulation shell is gone from every public route, the CMS layer is untouched, and the opening sequence, walker, and morph transition all degrade to a complete, legible page under reduced motion or a failed WebGL context.",
    category: "sites",
    tags: ["Portfolio", "Motion Design", "WebGL"],
    stack: [
      "Next.js",
      "TypeScript",
      "Payload CMS",
      "PostgreSQL",
      "Tailwind CSS",
      "GSAP",
      "OGL (WebGL)",
      "Vercel Blob",
    ],
    visual: "portfolio",
    cover: {
      src: "/projects/art-hur/home.png",
      alt: "ART'hur's centered archive stage with the dashed route and walker glyph",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/projects/art-hur/home.png",
        alt: "ART'hur's centered archive stage with the dashed route and walker glyph",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/art-hur/casa-264.png",
        alt: "ART'hur project case study header for Casa 264",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/art-hur/index.png",
        alt: "ART'hur contact-sheet index of every project",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/art-hur/about.png",
        alt: "ART'hur about page running the Living Tag at display scale",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/art-hur/contact.png",
        alt: "ART'hur contact page with direct paths first",
        width: 1440,
        height: 900,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Strip the shell, keep the foundation",
        body: "Next.js App Router, Payload CMS, PostgreSQL, and Vercel Blob stayed exactly as inherited. Every literal macOS desktop simulation — wallpaper, lock screen, dock, icons, window chrome — was removed from the public experience before any new visual direction was authored on top.",
      },
      {
        phase: "02",
        title: "Build the one-stage navigation",
        body: "A centered project stage, a wheel/touch-to-anchor gesture sync, and a controlled WebGL morph transition that completes on its own easing instead of being tied directly to scroll position.",
      },
      {
        phase: "03",
        title: "Author the motion signature",
        body: "A continuously breathing dashed route, a hand-drawn 15-frame walking glyph, and a restrained WebGL ripple hover layer over the stable active image — suppressed during transitions, reduced motion, and touch-only use.",
      },
      {
        phase: "04",
        title: "Interior routes, opening, and SEO",
        body: "The work case study, contact-sheet index, about, and contact routes; the two-surface room/sheet system; a resilient CSS-only opening sequence; and per-route Open Graph images and structured data.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js App Router",
        detail: "Public archive routes sharing one app with the Payload admin route group, plus localized routing.",
      },
      {
        layer: "CMS",
        label: "Payload CMS 3",
        detail: "Projects, media, and site settings, publication-gated the way the inherited foundation intended.",
      },
      {
        layer: "Data",
        label: "PostgreSQL + Vercel Blob",
        detail: "Relational content plus S3-compatible object storage for project imagery.",
      },
      {
        layer: "Motion",
        label: "OGL (WebGL) + GSAP / motion",
        detail: "The centered morph transition and ripple hover run on a controlled OGL renderer; DOM-level choreography runs on GSAP and motion.",
      },
    ],
    features: [
      {
        title: "One-stage project navigation",
        body: "A single wheel notch or short touch gesture selects the adjacent project and syncs the document anchor; the transition then completes on its own authored easing instead of being scrubbed by scroll distance.",
      },
      {
        title: "Dashed route and walker glyph",
        body: "A continuously breathing dashed line and a hand-authored 15-frame glyph carry direction and motion instead of a generic spinner or carousel arrow.",
      },
      {
        title: "Two-surface cut system",
        body: "Media routes render on a dark 'room' and reading routes on a light 'sheet', with the surface stamped on the route root so overscroll never reveals the wrong canvas color.",
      },
    ],
    challenges: [
      {
        title: "Decoupling gesture from animation",
        body: "The wheel/touch input had to commit to the adjacent project on one modest gesture rather than scrubbing shader progress directly off scroll distance, so the transition reads as an edit rather than a scroll-linked effect.",
      },
      {
        title: "Keeping data and shell separable",
        body: "The Payload CMS foundation and its data model had to survive completely intact while every public-facing macOS-simulation layer built on top of it was removed.",
      },
      {
        title: "An overlay that can't fail blank",
        body: "The full-screen opening sequence is CSS-only and fills backward from a complete final state, so a bug in the animation still renders the finished site instead of hiding it entirely.",
      },
    ],
    links: [
      { label: "Visit live site", href: "https://art-hur.vercel.app" },
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/ART-hur",
      },
    ],
  },
  {
    slug: "oishi",
    title: "Oishi Cozinha Japonesa",
    tagline: "A rodízio's anti-waste pricing, built as the whole site's thesis",
    index: "08",
    year: "2026",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Solo",
    description:
      "A marketing site for a São Gonçalo rodízio restaurant with 17K Instagram followers and no website — every price, hour, and menu item is real, and the one thing the site exists to say is a real discount: R$ 20 off per person if the whole table finishes what it orders.",
    problem:
      "Oishi's entire web presence was a Linktree-style page and a one-screen Canva site. Its menu and four price tiers lived only inside JPEGs, reservations arrived by phone, and delivery ran through a third-party app. Its real differentiator — a genuine, checkable anti-waste discount — had nowhere on the internet to be said out loud.",
    approach:
      "The whole site is built around one sentence already true of the business: 'Coma tudo o que pedir. Pague menos por isso.' Every rodízio tier always shows both prices together with the condition spelled out, never the discounted number alone — R$ 74,90 struck through, R$ 54,90 live, 'sem desperdício' underneath. Reference photography couldn't carry the site — 44 real photographs were graded by mean luminance with ffmpeg, and two-thirds measured too dark for a full-bleed hero — so the design is type-led and colour-led instead, with the brand's own sampled hinomaru gradient (#9A1114 → #E71B23) doing the work a professional photo shoot usually would. Every fact that wasn't confirmed — an exact phone digit, reservation party limits, a neighbourhood detail — renders as an honest '[a confirmar]' inline rather than a plausible guess.",
    outcome:
      "Live at oishicozinha.vercel.app across five routes — home, cardápio, two rodízio chapters, reserva, and contato — where every price tier renders both numbers and the real condition, the reservation form ends in a pre-filled WhatsApp message, and the still-open questions about hours and party limits stay visibly marked rather than silently answered.",
    category: "sites",
    tags: ["Restaurant", "Local Business", "Motion"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Lenis", "Motion"],
    visual: "rodizio",
    cover: {
      src: "/projects/oishi/home.png",
      alt: "Oishi Cozinha Japonesa hero with the 味 kanji set inside the hinomaru disc",
      width: 1456,
      height: 840,
    },
    screenshots: [
      {
        src: "/projects/oishi/home.png",
        alt: "Oishi Cozinha Japonesa hero with the 味 kanji set inside the hinomaru disc",
        width: 1456,
        height: 840,
      },
      {
        src: "/projects/oishi/cardapio.png",
        alt: "Rodízio Chisai showing both prices, R$ 74,90 and R$ 54,90, with the sem-desperdício condition",
        width: 1456,
        height: 840,
      },
      {
        src: "/projects/oishi/rodizio-com-sashimi.png",
        alt: "Rodízio com sashimi's two tiers, each with both prices and all three conversion exits",
        width: 1456,
        height: 840,
      },
      {
        src: "/projects/oishi/reserva.png",
        alt: "Oishi's reservation form, ending in a pre-filled WhatsApp message, with unconfirmed policy fields marked honestly",
        width: 1456,
        height: 840,
      },
      {
        src: "/projects/oishi/contato.png",
        alt: "Oishi's contact page with the real address and phone, and an honestly flagged unconfirmed city detail",
        width: 1456,
        height: 840,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Measure before designing",
        body: "44 reference photographs were graded by mean luminance with ffmpeg before any layout decision — 15 survive full-bleed, 20 work only in a framed panel, 9 are thumbnail-only, and none show the room or the team.",
      },
      {
        phase: "02",
        title: "Sample the brand instead of choosing it",
        body: "The hinomaru's red is a real vertical gradient sampled from the logo itself, not a stock 'Japanese red' — measured at 3.17:1 contrast on the ground colour, which is why it's reserved for fills and display type rather than body copy.",
      },
      {
        phase: "03",
        title: "Build the two-price component once",
        body: "Every rodízio tier renders through one component that always shows both prices and the verbatim condition — never the discounted number alone, never the full price without the offer beside it.",
      },
      {
        phase: "04",
        title: "Register every allowed fact",
        body: "A data-inventory document tracks every price, hour, and detail the site is allowed to state, each with its source — anything not in that register doesn't reach the page; it renders as '[a confirmar]' instead.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js App Router",
        detail: "Five static routes — home, cardápio, rodízio/[slug], reserva, contato — no server data, no database.",
      },
      {
        layer: "Motion",
        label: "GSAP + Lenis + Motion",
        detail: "Scroll-scrubbed cinema on the home route, smooth native scroll everywhere, component-level hover and reveal motion.",
      },
      {
        layer: "Content",
        label: "Typed TS, no CMS",
        detail: "Menu, prices, and facts live in src/content/, gated by the same 'never invent a fact' rule enforced across the codebase.",
      },
      {
        layer: "Conversion",
        label: "lib/contato/whatsapp.ts",
        detail: "The one wa.me builder every CTA on the site resolves through — delivery and reservations both terminate here.",
      },
    ],
    features: [
      {
        title: "The two-price component",
        body: "Every tier always shows the full price, the anti-waste price, and the real condition together — never one number alone.",
      },
      {
        title: "Luminance-graded photography",
        body: "Every photo on the site is shown at the size its own measured brightness actually supports, never stretched past its tier.",
      },
      {
        title: "Honest unresolved facts",
        body: "An unconfirmed hour, phone digit, or reservation rule renders as a visible '[a confirmar]' instead of a plausible placeholder.",
      },
    ],
    challenges: [
      {
        title: "A phone number that disagreed with itself",
        body: "WhatsApp deep links and two social posts gave one number; two printed flyers gave another. The conflict is contained to one builder function so the site can ship around it without resolving it everywhere it's used.",
      },
      {
        title: "Designing without a photo shoot",
        body: "Two-thirds of the 44 reference photographs measured too dark or too inconsistent for a photography-led design, so the entire visual system had to carry the brand through type and colour instead of imagery.",
      },
      {
        title: "Keeping the discount honest, not just prominent",
        body: "The anti-waste price only applies if the whole table finishes its food — showing R$ 54,90 without that condition would be a false price, so the condition is structurally part of the same component, never separable copy.",
      },
    ],
    links: [
      { label: "Visit live site", href: "https://oishicozinha.vercel.app" },
      { label: "View source", href: "https://github.com/BenitoPedro13/oishi" },
    ],
  },
  {
    slug: "trision",
    title: "Trísion",
    tagline: "One catalogue, a showcase for every reseller — no cart, ever",
    index: "07",
    year: "2026",
    role: "Full-stack product engineering",
    timeline: "Ongoing — Fase 0 of a phased build",
    team: "Solo delivery",
    description:
      "A brand site and multi-tenant reseller platform for a Brazilian eyewear label, where every independent optical shop that resells the brand gets its own storefront sharing one catalogue — never a themed copy of the brand's own site.",
    problem:
      "The client's entire web presence was a Linklist page and a one-screen Canva site, and her resellers — independent optical shops across Brazil — had nothing of their own to show a customer. The brand already existed: a name, a mark, a specific gold sampled from her own material, '24 years' as the one asset nobody else in the category has. The job was building the platform to carry that identity without letting every reseller flatten into an identical sub-brand.",
    approach:
      "A reseller is an endorsement, not a sub-brand, enforced in the data model itself — no colour field, no logo field, no font field, ever. Every path, brand site or reseller storefront, resolves through one WhatsApp deep-link builder. The catalogue and tenancy layers are built as typed seams over local mock data now, so the CMS arriving in the next phase is a new implementation behind an existing interface, not a rewrite. And where a rule says a number must be a real measurement or a photo must be real, the honest failure state ships instead of a placeholder that would quietly lie to an optician.",
    outcome:
      "A working Fase 0: the homepage, collections, catalogue, product pages, and a path-routed storefront stand-in all render end-to-end against typed mock data, dark-only, with the brand's own gold as the single accent — and every product photo gallery without a real shot renders an honest 'no photo' state rather than an invented one.",
    category: "product",
    tags: ["Multi-tenant SaaS", "Brand Identity", "Design System"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "Zustand"],
    visual: "eyewear",
    cover: {
      src: "/projects/trision/catalogo.png",
      alt: "Trísion catalogue with format/material/colour filters and real numeração on every card",
      width: 1440,
      height: 757,
    },
    screenshots: [
      {
        src: "/projects/trision/home.png",
        alt: "Trísion homepage: the thesis line and the starfield ground",
        width: 1440,
        height: 757,
      },
      {
        src: "/projects/trision/catalogo.png",
        alt: "Trísion catalogue with format/material/colour filters and real numeração on every card",
        width: 1440,
        height: 757,
      },
      {
        src: "/projects/trision/colecoes.png",
        alt: "Trísion collections index",
        width: 1440,
        height: 757,
      },
      {
        src: "/projects/trision/produto.png",
        alt: "Trísion product page showing the honest 'sem foto' empty state instead of a stock photo",
        width: 1440,
        height: 757,
      },
      {
        src: "/projects/trision/revendedores.png",
        alt: "Trísion reseller directory, filterable by state and city",
        width: 1440,
        height: 757,
      },
      {
        src: "/projects/trision/loja.png",
        alt: "A reseller's own storefront at /loja/[rev] — the Fase 0 stand-in for a subdomain",
        width: 1440,
        height: 757,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Scaffold and the pitch deck",
        body: "Design tokens sampled from the client's own material, including the specific gold rather than a generic stock tone. The first deliverable was a slide presentation built to extract the open questions — domain ownership, pricing model, WhatsApp routing — that block later phases, shown to the client on her phone.",
      },
      {
        phase: "02",
        title: "The brand components",
        body: "Hand-written corner brackets that frame something real, the millimetre numeração component with an inline-SVG square glyph, a wordmark drawn from one shared path source across header/favicon/share image, and a starfield canvas that degrades to a complete static page under reduced motion or no WebGL.",
      },
      {
        phase: "03",
        title: "Catalogue and tenancy, against typed mock data",
        body: "The full frontend — home, collections, a filterable catalogue, product pages, and a storefront stand-in — built behind one catalogue seam and one tenancy seam, so Payload can implement both later without the pages above them changing.",
      },
      {
        phase: "04",
        title: "Fase 1 — not started",
        body: "Payload CMS and Postgres, mounted once the client's apex domain is confirmed — the wildcard-subdomain storefront routing the whole multi-tenant model depends on can't ship without it.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js App Router",
        detail: "Brand routes and the Fase 0 storefront stand-in sharing one app, dark theme hardcoded, no light-mode toggle.",
      },
      {
        layer: "Catalogue seam",
        label: "One typed source function",
        detail: "Local mock data today; a CMS implementation later sits behind the same interface, not a rewrite.",
      },
      {
        layer: "Tenancy seam",
        label: "One scope function",
        detail: "Every tenant-scoped read — reseller, showcase — goes through this one place.",
      },
      {
        layer: "Conversion",
        label: "One wa.me builder",
        detail: "Every CTA on every route resolves through the same WhatsApp deep-link function.",
      },
    ],
    features: [
      {
        title: "Endorsement-only reseller storefronts",
        body: "A reseller gets a name, city, contact, and one photo — never a colour, logo, or font — enforced by the data model, not editorial discipline.",
      },
      {
        title: "Honest 'no photo' empty states",
        body: "Every product gallery without a real photograph says so plainly instead of substituting a stock image that isn't actually this brand's product.",
      },
      {
        title: "Real numeração or none at all",
        body: "The millimetre frame measurement renders only from real data, with its square glyph as inline SVG — never a placeholder value.",
      },
    ],
    challenges: [
      {
        title: "Building the CMS seam before the CMS",
        body: "Fase 0 has no database by design, but every future collection already has a typed consumer waiting for it — getting that boundary right without the real implementation to test against is the highest-risk part of the phasing.",
      },
      {
        title: "Never inventing a fact about the client's business",
        body: "No price, measurement, city, or reseller name gets invented — an unresolved fact is written down explicitly as a question to verify instead of a plausible-looking placeholder.",
      },
      {
        title: "A brand asset that's still an approximation",
        body: "The wordmark is currently an approximate redraw pending the original vector — every surface that renders it reads from one shared source so the real file, once it arrives, updates everywhere at once.",
      },
    ],
    links: [
      { label: "Visit live site", href: "https://trision.vercel.app" },
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/trision",
      },
    ],
  },
  {
    slug: "benibot",
    title: "Benibot",
    index: "23",
    year: "2026",
    category: "product",
    visual: "bot",
    tagline: "Discord community tools, organised into small, independently configurable modules",
    role: "Custom bot development and deployment setup",
    timeline: "2026 — source-reviewed case study; bot offline",
    team: "Solo",
    description: "A self-hosted Discord bot built on Red-DiscordBot, with custom help menus, community interactions, member levels and automatic slash-command registration. The case study documents the source; the bot remains offline.",
    problem: "Community features become difficult to discover and maintain when every command grows inside one bot file. Moderators also need controls that apply to their own server.",
    approach: "Red supplies the command framework and configuration backend. Separate custom cogs implement a category-based help browser, social interactions, XP with cooldowns and slash-command synchronisation. Configuration is scoped to the server or member as appropriate.",
    outcome: "The repository contains custom help, social, leveling and autoslash modules plus container deployment scripts. The illustration maps those source modules; it is not a Discord session or a claim of current uptime.",
    tags: [
      "Discord Automation",
      "Community Tools",
      "Python"
    ],
    stack: [
      "Python",
      "Red-DiscordBot",
      "discord.py",
      "PostgreSQL",
      "Docker"
    ],
    cover: {
      src: "/projects/benibot/architecture.png",
      alt: "Benibot architecture illustration based on source: Discord commands routed to help, social, leveling and autoslash cogs, with PostgreSQL configuration; bot offline",
      width: 1440,
      height: 900
    },
    screenshots: [],
    process: [
      {
        phase: "01",
        title: "Build on the command framework",
        body: "Use Red for permissions, configuration and cog loading rather than rebuilding the bot framework."
      },
      {
        phase: "02",
        title: "Make commands discoverable",
        body: "A selectable help menu navigates from category to cog, command and syntax, with a way back."
      },
      {
        phase: "03",
        title: "Keep server state separate",
        body: "Store engagement settings per server and XP per member; ignore bot messages and apply a cooldown."
      },
      {
        phase: "04",
        title: "Sync only when commands change",
        body: "AutoSlash compares command signatures before syncing, avoiding unnecessary global registration calls."
      }
    ],
    architecture: [
      {
        layer: "Entry",
        label: "Discord commands and events",
        detail: "Prefix and hybrid commands enter Red’s permission and dispatch system."
      },
      {
        layer: "Framework",
        label: "Red-DiscordBot",
        detail: "Loads cogs and provides configuration scoped to servers and members."
      },
      {
        layer: "Custom modules",
        label: "Help · social · leveling · autoslash",
        detail: "Independent modules handle discovery, interactions, XP and command registration."
      },
      {
        layer: "Persistence",
        label: "PostgreSQL configuration",
        detail: "The configured Red backend stores settings outside the bot process."
      }
    ],
    features: [
      {
        title: "Navigable help",
        body: "Select menus expose categories, modules and command syntax without a long flat command list."
      },
      {
        title: "Member progression",
        body: "XP, rank and leaderboards use server settings and an anti-spam cooldown."
      },
      {
        title: "Hybrid command registration",
        body: "Slash-capable commands are enabled and synced automatically when the available set changes."
      }
    ],
    challenges: [
      {
        title: "Command visibility has limits",
        body: "Only hybrid commands can become slash commands; prefix-only framework commands keep their original form."
      },
      {
        title: "Avoid repeated global syncs",
        body: "Persisting the last command signature avoids spending Discord registration calls on unchanged restarts."
      },
      {
        title: "Keep the evidence honest",
        body: "No bot was started for this case study. Source-backed architecture replaces an invented chat screenshot."
      }
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/benibot"
      }
    ]
  },
  {
    slug: "insta2figma",
    title: "Insta2Figma",
    index: "21",
    year: "2026",
    category: "product",
    visual: "design-automation",
    tagline: "Bring Instagram posts into a design canvas as organised image layers",
    role: "Plugin UI, backend and import pipeline",
    timeline: "2026 — Figma and Framer plugin codebase",
    team: "Solo",
    description: "A design workflow tool with a shared interface for Figma and Framer. It previews an Instagram profile, imports selected posts and carousel images through a queued backend, and places the images into the canvas.",
    problem: "Collecting social references by hand means downloading images, sorting carousels and arranging them again inside the design file. That repetitive preparation interrupts the design work.",
    approach: "A shared plugin UI talks to the host through an adapter. NestJS manages previews, jobs and quotas; BullMQ workers fetch assets and store them in object storage. The Figma plugin groups assets by post and places image-filled rectangles in rows while preserving carousel order.",
    outcome: "The repository includes both host adapters, asynchronous imports, history and favourites. The real plugin capture shows profile preview and import controls. Imported images are movable layers; text and graphics inside each post remain raster content.",
    tags: [
      "Design Automation",
      "Figma Plugin",
      "Asset Import"
    ],
    stack: [
      "TypeScript",
      "React",
      "Figma Plugin API",
      "Framer",
      "NestJS",
      "BullMQ / Redis",
      "PostgreSQL",
      "S3 / MinIO"
    ],
    cover: {
      src: "/projects/insta2figma/plugin-ui.png",
      alt: "Real Insta2Figma plugin panel showing the mainnet.design profile preview, post count, carousel options, history and favourites tabs",
      width: 1440,
      height: 1071
    },
    screenshots: [
      {
        src: "/projects/insta2figma/plugin-ui.png",
        alt: "The original plugin capture: import options beside a grid of profile images; no typography reconstruction is shown",
        width: 1440,
        height: 1071
      }
    ],
    process: [
      {
        phase: "01",
        title: "Share the interface",
        body: "Use one React UI and a PluginHost contract for Figma and Framer."
      },
      {
        phase: "02",
        title: "Preview before importing",
        body: "Expose profile results, post ranges and carousel choices before starting a background job."
      },
      {
        phase: "03",
        title: "Fetch outside the plugin",
        body: "The API queues the import while workers collect assets and prepare storage URLs."
      },
      {
        phase: "04",
        title: "Place ordered image layers",
        body: "Group by post, sort carousel slots and place images at their original aspect ratios."
      }
    ],
    architecture: [
      {
        layer: "Interface",
        label: "Shared React plugin UI",
        detail: "Preview, import choices, history and favourites share a host-independent component package."
      },
      {
        layer: "Host bridge",
        label: "Figma and Framer adapters",
        detail: "Each adapter translates the shared contract into its host’s APIs."
      },
      {
        layer: "Jobs",
        label: "NestJS + BullMQ",
        detail: "The API owns job status and quotas; workers collect and upload media."
      },
      {
        layer: "Assets",
        label: "Object storage + canvas layers",
        detail: "Signed asset URLs feed image layers grouped by post and carousel position."
      }
    ],
    features: [
      {
        title: "Profile preview",
        body: "Review the source profile and import options before sending work to the queue."
      },
      {
        title: "Carousel-aware placement",
        body: "Image slots retain their order and are laid out together by post."
      },
      {
        title: "Reusable import history",
        body: "History and favourites persist through the host storage adapter."
      }
    ],
    challenges: [
      {
        title: "Two hosts, one workflow",
        body: "Keep plugin behaviour consistent while isolating Figma’s message bridge from Framer’s direct API calls."
      },
      {
        title: "Partial image failures",
        body: "Bounded concurrent downloads and per-image error handling let other assets continue when one download fails."
      },
      {
        title: "Describe what remains editable",
        body: "The plugin creates image layers, not reconstructed text or vector artwork inside an Instagram post."
      }
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/insta2figma"
      }
    ]
  },
  {
    slug: "network-monitor",
    title: "Network Monitor",
    index: "22",
    year: "2026",
    category: "data",
    visual: "network",
    tagline: "DNS queries and passive connection logs, joined into a readable network picture",
    role: "Telemetry pipeline and dashboard development",
    timeline: "2026 — local telemetry system; synthetic demo shown",
    team: "Solo",
    description: "A home-network telemetry system combining AdGuard Home DNS logs, passive Zeek connection records, PostgreSQL and MaxMind geolocation. Grafana presents queries, destinations, flows and alerts. The screenshots use generated demo records only.",
    problem: "DNS logs show requested domains but miss connections that have no matching DNS trail. Understanding network activity requires both views, with a clear distinction between observed traffic and missing coverage.",
    approach: "A NestJS collector polls AdGuard logs and tails Zeek connection and TLS logs. It maps devices, deduplicates events and enriches public destinations through a cached MaxMind lookup. PostgreSQL keeps DNS and flow records separately; provisioned Grafana dashboards query both.",
    outcome: "The source includes DNS ingestion, passive flow mapping, anomaly checks and four provisioned dashboards. For this case study, an isolated Grafana and PostgreSQL instance renders synthetic DNS, flow and geolocation records. No home-network sensor or real device data was used.",
    tags: [
      "Network Telemetry",
      "Grafana",
      "Passive Monitoring"
    ],
    stack: [
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "AdGuard Home",
      "Zeek",
      "MaxMind GeoLite2",
      "Grafana",
      "Docker"
    ],
    cover: {
      src: "/projects/network-monitor/overview.png",
      alt: "Real Grafana overview dashboard with a synthetic-demo banner, generated query counts, device timelines and alert examples",
      width: 1440,
      height: 900
    },
    screenshots: [
      {
        src: "/projects/network-monitor/world-map.png",
        alt: "Grafana destination map and details table populated with synthetic geolocation records, explicitly labelled demo data",
        width: 1440,
        height: 900
      },
      {
        src: "/projects/network-monitor/flows.png",
        alt: "Grafana flow dashboard showing generated connections, protocol breakdown and missing-DNS examples; synthetic demo data",
        width: 1440,
        height: 900
      },
      {
        src: "/projects/network-monitor/device.png",
        alt: "Grafana per-device dashboard for a synthetic demo device with query history and example alerts",
        width: 1440,
        height: 900
      }
    ],
    process: [
      {
        phase: "01",
        title: "Collect DNS observations",
        body: "Poll AdGuard queries and associate them with registered device identities."
      },
      {
        phase: "02",
        title: "Add the passive flow view",
        body: "Read Zeek connection and TLS logs to cover traffic that DNS alone cannot explain."
      },
      {
        phase: "03",
        title: "Enrich destinations once",
        body: "Cache IP geolocation and ASN lookups before joining them into dashboard queries."
      },
      {
        phase: "04",
        title: "Separate demonstration from observation",
        body: "Capture the real dashboards against generated records, with a visible synthetic-data banner."
      }
    ],
    architecture: [
      {
        layer: "DNS",
        label: "AdGuard Home",
        detail: "Query logs provide domains, client addresses and blocked-query status."
      },
      {
        layer: "Flows",
        label: "Passive Zeek sensor",
        detail: "Connection and TLS metadata add protocols, bytes and available server names."
      },
      {
        layer: "Ingestion",
        label: "NestJS + PostgreSQL + GeoLite2",
        detail: "Collectors map devices, deduplicate records and cache destination enrichment."
      },
      {
        layer: "Presentation",
        label: "Provisioned Grafana dashboards",
        detail: "Overview, device, destination-map and flow views use committed SQL queries."
      }
    ],
    features: [
      {
        title: "DNS and connection views",
        body: "Separate records expose both domain queries and observed internet-egress flows."
      },
      {
        title: "Destination geography",
        body: "Cached location and ASN fields support a map and destination detail tables."
      },
      {
        title: "Traceable alert rules",
        body: "Source-defined checks flag frequent domains and connections without a recent DNS match."
      }
    ],
    challenges: [
      {
        title: "DNS is incomplete evidence",
        body: "A connection can exist without a visible DNS query; the flow view preserves that distinction."
      },
      {
        title: "Device attribution depends on deployment",
        body: "Docker Desktop relays hide original client addresses, so the source uses native AdGuard for device attribution."
      },
      {
        title: "Demonstrate without exposing a household",
        body: "Documentation IP ranges, demo device names and generated events keep the portfolio independent of private traffic."
      }
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/network-monitor"
      }
    ]
  },
  {
    slug: "bee-dash",
    title: "Bee Dash",
    tagline: "Influencer marketing analytics without manual reporting",
    index: "02",
    year: "2024",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Small delivery team",
    description:
      "A dashboard for marketing teams that pulls numbers from social media accounts automatically and shows whether a campaign is actually working.",
    problem:
      "Influencer campaign reporting is usually a spreadsheet assembled by hand. Someone opens each creator's analytics, copies reach and engagement into cells, and by the time the report is ready the campaign has already moved on.",
    approach:
      "Bee Dash ingests metrics through social platform APIs, maps incompatible fields into one canonical schema, and renders comparable decision-focused views. The API, client dashboard, and internal admin live in one monorepo with shared types so metric definitions cannot drift silently between applications.",
    outcome:
      "Campaign performance becomes visible in near real time, with creators compared on equivalent metrics instead of platform-specific vanity numbers.",
    category: "data",
    tags: ["Dashboard", "Marketing", "Integrations"],
    stack: [
      "Next.js",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "shadcn/ui",
      "pnpm workspaces",
      "Social APIs",
    ],
    visual: "analytics",
    cover: {
      src: "/projects/bee-dash/home.png",
      alt: "Bee Dash home dashboard with campaign and creator stats",
      width: 1440,
      height: 2072,
    },
    screenshots: [
      {
        src: "/projects/bee-dash/home.png",
        alt: "Bee Dash home dashboard with campaign and creator stats",
        width: 1440,
        height: 2072,
      },
      {
        src: "/projects/bee-dash/campanhas.png",
        alt: "Bee Dash campaigns list view",
        width: 1440,
        height: 1127,
      },
      {
        src: "/projects/bee-dash/creators.png",
        alt: "Bee Dash creators grid and performance table",
        width: 1334,
        height: 1664,
      },
      {
        src: "/projects/bee-dash/login.png",
        alt: "Bee Dash login screen",
        width: 1440,
        height: 1313,
      },
      {
        src: "/projects/bee-dash/loading.png",
        alt: "Bee Dash loading screen",
        width: 1440,
        height: 1313,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Define canonical metrics",
        body: "The team agreed what reach, engagement, and campaign performance mean across platforms before writing platform-specific adapters.",
      },
      {
        phase: "02",
        title: "Build ingestion adapters",
        body: "Each social source handles its own authentication, pagination, and rate limits while producing the same normalized output.",
      },
      {
        phase: "03",
        title: "Design around decisions",
        body: "Every chart answers a practical question: campaign pacing, creator comparison, renewal value, or best-performing content format.",
      },
      {
        phase: "04",
        title: "Share contracts, not copies",
        body: "API, dashboard, and admin consume shared domain types and UI foundations from one workspace.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js dashboard",
        detail: "Campaign views, creator comparison, filters, and interactive data visualization.",
      },
      {
        layer: "Internal",
        label: "Operations admin",
        detail: "Account, campaign, access, and source management kept separate from the client product.",
      },
      {
        layer: "API",
        label: "NestJS service",
        detail: "Modular ingestion, aggregation, scheduling, and access control.",
      },
      {
        layer: "Data",
        label: "PostgreSQL + Prisma",
        detail: "Normalized time-series metrics with typed queries and versioned migrations.",
      },
    ],
    features: [
      {
        title: "Multi-platform ingestion",
        body: "Scheduled adapters pull social data and map it into one stable reporting model.",
      },
      {
        title: "Equivalent creator comparison",
        body: "Creators can be compared on normalized metrics instead of unrelated platform-specific fields.",
      },
      {
        title: "Interactive campaign views",
        body: "Teams filter and drill into live reporting rather than receiving another static export.",
      },
    ],
    challenges: [
      {
        title: "Aggressive rate limits",
        body: "Ingestion is batched, scheduled, and backed off deliberately rather than retrying blindly.",
      },
      {
        title: "Platform schema drift",
        body: "Adapters isolate API churn so a platform change does not spread into every chart and query.",
      },
      {
        title: "Growing historical volume",
        body: "The schema supports trend queries without turning every dashboard request into a full-history scan.",
      },
    ],
    links: [
      { label: "Visit live site", href: "https://www.thatsbee.co" },
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/bee-dash-monorepo",
      },
    ],
  },
  {
    slug: "fa-moveis",
    title: "F&A Móveis",
    tagline: "A furniture catalogue where every measurement on the page is the real one",
    index: "09",
    year: "2026",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Solo",
    description:
      "A catalogue site for a Rio de Janeiro furniture shop that sold entirely over WhatsApp from a dormant Facebook page. No cart, no checkout — every product page ends in a pre-filled WhatsApp message to the owner, and every centimetre shown on it is a real, sourced measurement.",
    problem:
      "Fátima has run a neighbourhood furniture business for years with no website — just a Facebook page gone dormant since February 2022. She resells factory furniture, delivers it, and assembles it, and every sale already happened over WhatsApp. This was a paid client project on a tight budget where the demo had to come before the money: a working site built on her real brand and real stock, shown to her on her phone, was what won the job.",
    approach:
      "The build is deliberately backend-less: a typed TypeScript catalogue in content/, no CMS, no database, no monthly bill. Every measurement is stored as a number in centimetres and formatted at the edge, never hand-typed as a string, and every wa.me link is built by one function reading her real phone number from a single content module. Nothing outside lib/catalog/source.*.ts is allowed to import a Shopify type, which is what makes a later Shopify upsell a one-module swap instead of a rewrite. Where a price wasn't confirmed, the page says so — 'Consulte o preço' — instead of shipping a plausible number.",
    outcome:
      "Live at fa-moveis.vercel.app with 13 real products — no illustrative filler left on the site — 3 from her own D'Doro line and 10 from a second Novo Horizonte supplier, priced against real supplier sheets and her own WhatsApp confirmations. 10 of the 13 carry a confirmed price; the remaining 3 show an honest 'Consulte o preço' rather than a guess. A production build measured Lighthouse 93 performance and 100 accessibility on /produtos, CLS 0, every product image under 32 KB against a 180 KB budget.",
    category: "sites",
    tags: ["Local Business", "Catalogue", "No-CMS"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "Vercel"],
    visual: "furniture",
    cover: {
      src: "/projects/fa-moveis/home.png",
      alt: "F&A Móveis homepage hero with the Roupeiro Mônaco Plus and its real 2,30 × 2,40 m dimension lines",
      width: 1456,
      height: 840,
    },
    screenshots: [
      {
        src: "/projects/fa-moveis/home.png",
        alt: "F&A Móveis homepage hero with the Roupeiro Mônaco Plus and its real 2,30 × 2,40 m dimension lines",
        width: 1456,
        height: 840,
      },
      {
        src: "/projects/fa-moveis/produtos.png",
        alt: "F&A Móveis /produtos catalogue with category filters and real measurements on every card",
        width: 1456,
        height: 840,
      },
      {
        src: "/projects/fa-moveis/produto.png",
        alt: "F&A Móveis product page for the Roupeiro Mônaco Plus, showing L × A × P measurements and the WhatsApp CTA",
        width: 1456,
        height: 840,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Scaffold on her real brand",
        body: "Name, mark, the rose accent (#A87C7C), and a Didone serif were already hers, evidenced in her own Facebook video — the job was bringing an existing identity onto the web with better craft, never redesigning it from zero.",
      },
      {
        phase: "02",
        title: "A typed catalogue, no CMS",
        body: "content/produtos.ts, categorias.ts, ambientes.ts, and loja.ts became the single source of truth; components read only the domain Produto type, never a raw content import.",
      },
      {
        phase: "03",
        title: "Real stock, real prices",
        body: "The 27-product illustrative catalogue used to demo the concept was removed once real supplier stock replaced it — 3 D'Doro pieces from Fátima's own catalogue QR codes, 10 Novo Horizonte pieces priced from a supplier sheet with the same freight-and-tax markup used on an earlier sibling project.",
      },
      {
        phase: "04",
        title: "The real-device checklist",
        body: "A pass against the live deployment, not localhost, caught two defects invisible from a dev server: every WhatsApp message was shipping a literal localhost URL, and /produtos had no Open Graph card.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js App Router",
        detail: "Server-rendered catalogue, product, and home routes — zero client components in the shipped build.",
      },
      {
        layer: "Catalogue",
        label: "content/*.ts",
        detail: "Typed product, category, and store data — the only source any page or component is allowed to read.",
      },
      {
        layer: "Conversion",
        label: "lib/whatsapp.ts",
        detail: "The one wa.me builder used by every product CTA, reading the phone number from content/loja.ts.",
      },
      {
        layer: "Hosting",
        label: "Vercel",
        detail: "Fully static, no database, no auth — a production build fails on purpose if SITE_URL would resolve to localhost.",
      },
    ],
    features: [
      {
        title: "Real measurements, formatted at the edge",
        body: "Every dimension is stored as a number in centimetres and rendered as 'L × A × P' — never typed as a display string, never rounded by hand.",
      },
      {
        title: "Honest pricing",
        body: "10 of 13 products show a confirmed price; the other 3 say 'Consulte o preço' instead of a plausible guess.",
      },
      {
        title: "One WhatsApp builder",
        body: "Every product page, from any category, resolves through the same pre-filled wa.me link — no second place composes that URL.",
      },
    ],
    challenges: [
      {
        title: "A localhost URL that shipped to production",
        body: "An unset SITE_URL fell back silently to localhost, so the deployed site's own WhatsApp messages carried a dead link — caught by a real-device pass against the live URL, not the dev server, and fixed by failing the build outright on that exact misconfiguration.",
      },
      {
        title: "Sourcing prices for stock that wasn't hers to guess",
        body: "Novo Horizonte's 10 pieces needed real supplier-sheet numbers and the same freight-plus-tax markup logic already used on a sibling project — 3 items still show 'Consulte o preço' because that number wasn't confirmed yet, not because it was estimated.",
      },
      {
        title: "Retiring the demo catalogue without losing the pitch",
        body: "The original 27-item illustrative catalogue existed to win the job before real stock was ready; removing it once 13 real products existed meant the site never quietly kept selling furniture that wasn't actually in stock.",
      },
    ],
    links: [
      { label: "Visit live site", href: "https://fa-moveis.vercel.app" },
      { label: "View source", href: "https://github.com/BenitoPedro13/fa-moveis" },
    ],
  },
  {
    slug: "prumo",
    title: "Prumo",
    tagline: "Credit pre-qualification before apartment browsing, for MCMV buyers",
    index: "04",
    year: "2026",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Solo delivery",
    description:
      "A marketing and pre-qualification site for a Rio real-estate broker, where a family gets an honest MCMV credit verdict in about a minute, before they ever compare apartments.",
    problem:
      "The broker doesn't own inventory or set prices — she resells the same Cury Construtora launches, from the same PDFs, as every other broker in the city. In Minha Casa Minha Vida specifically, the real anxiety is credit approval, not finishes, yet nearly every listing site in the segment answers 'which apartment' first and leaves qualification for a phone call.",
    approach:
      "The product puts the credit question first: a six-step pre-qualification flow returns one of five honest outcomes — never a binary yes/no — with zero bureau lookups and zero document uploads. Every policy-sensitive number behind it lives in a CMS global instead of in code, flagged as an illustrative suggestion until confirmed against Caixa's current tables. A proposal sent to a qualified lead freezes its own commercial numbers at creation and refuses outright to generate if its price table has expired.",
    outcome:
      "A live product where a visitor gets a real MCMV verdict without typing a CPF, and where a shared proposal always shows both the installment paid today and the INCC-projected one at handover, because the data model makes it structurally impossible to show only one.",
    category: "product",
    tags: ["Real Estate", "MCMV Credit", "Lead Qualification"],
    stack: [
      "Next.js",
      "TypeScript",
      "Payload CMS",
      "PostgreSQL",
      "Tailwind CSS",
      "shadcn/ui",
      "Vercel Blob",
    ],
    visual: "realestate",
    cover: {
      src: "/projects/prumo/home.png",
      alt: "Prumo homepage stating the credit-before-apartment order",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/projects/prumo/home.png",
        alt: "Prumo homepage stating the credit-before-apartment order",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/prumo/empreendimentos.png",
        alt: "Prumo catálogo listing Cury launches by neighbourhood",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/prumo/simulador.png",
        alt: "Prumo pre-qualification flow with the plumb-rail progress indicator",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/prumo/proposta.png",
        alt: "Prumo shared proposal page, a personal letter with frozen commercial numbers",
        width: 1440,
        height: 900,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Scaffold and legal identity",
        body: "Next.js and Payload CMS 3 scaffolded together, with the broker's CRECI signature — name, license number, photo, strict proportion rules — built before any page that would need it, since it's a legal requirement on every surface rather than a design nicety.",
      },
      {
        phase: "02",
        title: "Catálogo and the publication gate",
        body: "Property and commercial-condition records that Payload itself refuses to publish until registro and cartório fields are filled — an incomplete legal record can't reach a real visitor by construction.",
      },
      {
        phase: "03",
        title: "The pre-qualification engine",
        body: "MCMV bracket arithmetic, a plumb-rail progress indicator built as a physically simulated rope rather than a keyframed clip, and a result screen that returns every qualification blocker at once instead of one at a time.",
      },
      {
        phase: "04",
        title: "The shared proposal and first deployment",
        body: "A single-use proposal link that freezes its own numbers at creation and hard-blocks generation on an expired price table, shipped to Neon Postgres and Vercel Blob via the Vercel Marketplace integration.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js App Router",
        detail: "Public marketing, catálogo, pre-qualification, and proposal routes sharing one app with the CMS admin.",
      },
      {
        layer: "CMS",
        label: "Payload CMS 3",
        detail: "Publication-gated property records plus a policy-numbers global flagged as suggestions until confirmed.",
      },
      {
        layer: "Data",
        label: "Neon Postgres + Vercel Blob",
        detail: "One managed database across environments, object storage for renders and floor plans.",
      },
    ],
    features: [
      {
        title: "Five-outcome pre-qualification",
        body: "Approved in-band, approved in a different faixa, above the faixas, outside the program, or an honest 'not yet' — the last returning every blocker at once.",
      },
      {
        title: "Frozen, hard-gated proposals",
        body: "Commercial numbers copied into the document at creation; generation blocked outright by an expired price table.",
      },
      {
        title: "Flagged, not hardcoded, policy numbers",
        body: "MCMV faixas, rates, and subsidy bands live in the admin behind a visible confirmation flag, never shipped as literals in code.",
      },
    ],
    challenges: [
      {
        title: "Housing policy that moves faster than a codebase",
        body: "MCMV brackets shifted by federal portaria mid-project, which pushed unconfirmed numbers into a flagged, admin-editable global instead of code.",
      },
      {
        title: "An honest 'not yet'",
        body: "The fifth outcome had to read as useful rather than a rejection — a returned list of every blocker, not just the first one found.",
      },
    ],
    links: [
      { label: "Visit live preview", href: "https://prumo-drab-three.vercel.app" },
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/prumo",
      },
    ],
  },
  {
    slug: "outubro",
    title: "Outubro Idiomas",
    tagline: "A language school's site rebuilt around its own verb: destravar",
    index: "11",
    year: "2026",
    role: "Design and full-stack engineering",
    timeline: "Ongoing — pages built, CMS and content next",
    team: "Solo delivery",
    description:
      "A rebuild of a Brazilian online language school's website in Portuguese, English and Spanish, elevating an identity the brand had already redesigned but its website never caught up with.",
    problem:
      "Outubro Idiomas teaches English, French, Spanish and German to Brazilian working adults in live online classes. It had already redrawn its name, colours and mark; the old site still had the right content but none of the brand. Most visitors are expected to arrive on a phone from WhatsApp, so the site has to convert there first, and every page has to stand on its own in search.",
    approach:
      "The brand's own verb, destravar (to unstick), became the signature interaction: a doodled cord untangles as the hero headline resolves, and 'língua' lands as the cord straightens. The brandbook governs palette, Source Sans as the only typeface and the official lockups. Motion uses GSAP and Lenis with WebGL deliberately rejected, to protect mobile performance. Every page exists in three locales with localized URLs, and pricing, FAQ and testimonials read from Payload-shaped stand-ins so the CMS can replace them without touching a page.",
    outcome:
      "All pages built in PT, EN and ES on a preview deployment: a 13-section home, method, pricing, testimonials, FAQ, contact, careers and privacy. The CMS and the final content pass with the client come next; testimonials stay openly placeholder until real ones arrive.",
    category: "sites",
    tags: ["Landing Page", "Motion", "i18n"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS v4", "shadcn/ui", "GSAP", "Lenis"],
    visual: "language",
    cover: {
      src: "/projects/outubro/home.png",
      alt: "Outubro Idiomas home: 'Bora destravar sua língua e seu futuro?' beside a WhatsApp-style conversation card",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/outubro/home.png", alt: "Outubro Idiomas home hero with the destravar headline and a WhatsApp-style card", width: 1440, height: 900 },
      { src: "/projects/outubro/precos.png", alt: "Pricing page: individual and paired classes, monthly price per student", width: 1440, height: 900 },
      { src: "/projects/outubro/metodo.png", alt: "Method page: a communicative approach for Brazilian working adults", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Research the brand that already exists", body: "The old site's content was extracted and the references analysed; the job was to elevate a redesigned identity, not invent a new one." },
      { phase: "02", title: "Find the signature in the brand's verb", body: "Destravar became the hero interaction: the untangling cord, drawn like a doodle, timed to the headline." },
      { phase: "03", title: "Three locales, one route map", body: "Portuguese unprefixed, English and Spanish with localized slugs, generated from one explicit route map that keeps /admin safe." },
      { phase: "04", title: "Pages first, CMS behind seams", body: "Every page rendered from Payload-shaped stand-ins, so plugging in the CMS swaps function bodies, not pages." },
    ],
    architecture: [
      { layer: "App", label: "Next.js App Router, [lang]", detail: "Built-in i18n pattern with dictionaries per locale; no i18n library." },
      { layer: "Routing", label: "One localized route map", detail: "Exact rewrites and redirects per page, so /metodo, /en/method and /es/metodo are the same page." },
      { layer: "Motion", label: "GSAP + Lenis, tier 2", detail: "Small client leaves own the animation; WebGL rejected for mobile performance." },
      { layer: "Content", label: "Payload-shaped stand-ins", detail: "Pricing, FAQ and testimonials behind get* functions the CMS will implement." },
    ],
    features: [
      { title: "A signature interaction from the brand's own word", body: "The cord untangling as the headline resolves is destravar drawn literally, not a generic unlock icon." },
      { title: "Brandbook first", body: "Palette, Source Sans as the only typeface and the official lockups come from the client's brandbook, overriding design-taste defaults where they conflict." },
      { title: "Localized URLs", body: "Each page has its own slug in each language, so every locale is a real page for search, not a query string." },
    ],
    challenges: [
      { title: "Pretty and fast on a phone", body: "Most visitors are expected to arrive from WhatsApp on a phone, so the motion tier was chosen for mobile performance first and WebGL was left out." },
      { title: "Content not yet chosen", body: "Final copy, testimonials and this year's prices are a pass with the client still open, so the build ships honest placeholders rather than invented ones." },
    ],
    links: [
      { label: "Visit preview", href: "https://outubroidiomas.vercel.app" },
      { label: "View source", href: "https://github.com/BenitoPedro13/outubro" },
    ],
  },
  {
    slug: "unimeet",
    title: "UniMeet",
    tagline: "University fairs sold through one standardised event page, plus the social plan that fills them",
    index: "10",
    year: "2026",
    role: "Full-stack product engineering · social strategy",
    timeline: "Delivered October 2026",
    team: "Solo delivery, with the client's brand designer",
    description:
      "A recruitment website for European universities: an admin-driven event engine where one tour record becomes a standardised fair page ending in a priced registration form, plus Instagram and LinkedIn plans and a post builder rendering the brand's own slides.",
    problem:
      "UniMeet sells stands at university fairs across the Western Balkans and campus visits in Europe. The commercial path is short and unforgiving: event page, registration form, sales conversation, invoice offline. Every fair needed the same page without the content model giving up, the price shown live had to match the price confirmed later, and the buyers were university staff, many at public bodies with their own accessibility expectations.",
    approach:
      "One Payload collection with a kind discriminator drives every fair and campus page in a fixed section order, so a new tour is data entry, not design. Pricing is one pure function in integer cents, run identically in the browser's live preview and in the server hook that freezes a quote snapshot at submission, so a confirmation keeps what was actually quoted. Spam protection uses a honeypot and a hashed-IP rate limit, analytics are self-hosted and cookieless, and the site makes no third-party request from a page, which is why it needs no cookie banner. The social work followed the same rule: research first, then a plan and a builder that renders posts from the CMS.",
    outcome:
      "Delivered on the client's v1 identity at unimeet.eu, with registrations persisted and emailed, axe-clean at 390, 768 and 1440 wide, and a sitemap-driven SEO pass with a generated share card per page. The screenshots here are the proposed v2 design system built alongside it; the client chose to keep v1 live.",
    category: "product",
    tags: ["Event Platform", "CMS", "Social Strategy"],
    stack: ["Next.js", "Payload CMS", "PostgreSQL", "TypeScript", "Tailwind CSS v4", "TanStack Query", "Playwright"],
    visual: "fairs",
    cover: {
      src: "/projects/unimeet/home.png",
      alt: "UniMeet home in the proposed v2 design: a recruitment hero beside the next fair tour card (proposal; v1 is live)",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/unimeet/home.png", alt: "UniMeet home in the proposed v2 design, next fair tour beside the hero (proposal; v1 is live)", width: 1440, height: 900 },
      { src: "/projects/unimeet/fair-tour.png", alt: "The EBEUF 2027 fair tour page in the proposed v2 design: four cities, dates and per-city stand prices (proposal)", width: 1440, height: 900 },
      { src: "/projects/unimeet/university-fairs.png", alt: "University fairs index in the proposed v2 design, filterable by country and season (proposal)", width: 1440, height: 900 },
      { src: "/projects/unimeet/for-universities.png", alt: "For Universities page in the proposed v2 design (proposal)", width: 1440, height: 900 },
      { src: "/projects/unimeet/instagram-plan.png", alt: "UniMeet's Instagram plan page: research, strategy and the first posts, rendered from the CMS", width: 1440, height: 900 },
      { src: "/projects/unimeet/linkedin-plan.png", alt: "UniMeet's LinkedIn plan page: the buyer-side companion to the Instagram plan", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "The pitch, in three identities", body: "The proposal that won the contract was itself a page, rendered in three candidate identities from one content source, then retired once the client's designer delivered the real brand." },
      { phase: "02", title: "One content model for every fair", body: "Tours, universities, schools and registrations in Payload; one kind discriminator and a fixed section order keep every event page standardised instead of a free-form page builder." },
      { phase: "03", title: "Pricing that can't drift", body: "A single pricing function in integer cents, tested under a non-UTC timezone, powers the live preview and freezes a quote at submission; a forged price in a raw request is stripped before the hook runs." },
      { phase: "04", title: "Social plans and a post builder", body: "Ten competitor accounts read, then Instagram and LinkedIn plans as pages, with a staff-only builder that renders posts from tours and fair cities in the brand's own templates." },
    ],
    architecture: [
      { layer: "App", label: "Next.js + Payload in one app", detail: "The admin ships with the site; pages are static and revalidated from Payload hooks." },
      { layer: "Data", label: "PostgreSQL on Neon, EU region", detail: "Every schema change goes through a reviewed migration." },
      { layer: "Money path", label: "lib/pricing.ts", detail: "One pure function for the live preview and the frozen server quote, in integer cents." },
      { layer: "Social", label: "lib/social on lib/og", detail: "Slides rendered server-side as the file to post, so the preview and the download can't differ." },
    ],
    features: [
      { title: "A standardised event engine", body: "A new fair tour is a record, not a design job: the same sections, in the same order, ending in the same registration form." },
      { title: "A quote frozen at submission", body: "Tour prices can change later; a confirmation always shows the price the university was actually quoted." },
      { title: "No cookie banner needed", body: "Self-hosted fonts, cookieless analytics through a same-origin path, and no third-party request from any page." },
    ],
    challenges: [
      { title: "The client kept v1", body: "A richer v2 design system was built page by page as isolated routes, so nothing on the live site changed while it was reviewed; the client chose to stay on v1, and v2 remains a proposal." },
      { title: "Dates a day early", body: "Payload stores dates as UTC midnight; formatting them in local time printed every fair a day early on any host west of UTC, so every stored date is now formatted in UTC and the tests run in São Paulo time." },
      { title: "An email that could hang a registration", body: "Nodemailer's default timeouts would have let an unreachable mail server hold a registration open for minutes; explicit timeouts keep the submission fast and record the email as failed instead." },
    ],
    links: [{ label: "Visit live site (v1)", href: "https://www.unimeet.eu" }],
  },
  {
    slug: "sua-mesa-fit",
    title: "Sua Mesa Fit",
    tagline: "A custom Shopify storefront without a theme-shaped ceiling",
    index: "03",
    year: "2024",
    role: "Frontend product engineering",
    timeline: "2 months",
    team: "Small delivery team",
    description:
      "An online food store where shop management stays in Shopify while the entire customer-facing site is custom-built, distinctive, and fast.",
    problem:
      "Shopify themes are quick to launch and hard to differentiate. The client needed Shopify's operational reliability for inventory, orders, payments, and fulfillment, but a storefront with full control over identity, layout, search, and performance.",
    approach:
      "The storefront is headless. Shopify remains the source of truth for commerce operations while a separate Hydrogen application renders the customer experience from Storefront API data. Checkout stays on battle-tested Shopify infrastructure instead of being rebuilt unnecessarily.",
    outcome:
      "A custom, server-rendered storefront with fast search and cart shipping calculation, backed by the Shopify operations the client already trusted.",
    category: "sites",
    tags: ["E-commerce", "Shopify", "Custom storefront"],
    stack: ["Hydrogen", "Remix", "Shopify", "TypeScript", "GraphQL"],
    visual: "commerce",
    cover: {
      src: "/projects/sua-mesa-fit/product-hero.png",
      alt: "Sua Mesa Fit product presentation page",
      width: 1086,
      height: 1313,
    },
    screenshots: [
      {
        src: "/projects/sua-mesa-fit/product.png",
        alt: "Sua Mesa Fit product customization page",
        width: 1086,
        height: 3410,
      },
      {
        src: "/projects/sua-mesa-fit/about.png",
        alt: "Sua Mesa Fit about page with team and brand story",
        width: 1086,
        height: 4260,
      },
      {
        src: "/projects/sua-mesa-fit/blog.png",
        alt: "Sua Mesa Fit blog listing page",
        width: 1086,
        height: 2450,
      },
      {
        src: "/projects/sua-mesa-fit/parcerias.png",
        alt: "Sua Mesa Fit partner signup page",
        width: 1086,
        height: 2996,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Audit the catalogue",
        body: "Products, variants, collections, and availability rules were mapped first because the data model determines what the interface can express.",
      },
      {
        phase: "02",
        title: "Build the commerce system",
        body: "Product cards, variant selectors, search results, cart lines, and price states became reusable components before pages were assembled.",
      },
      {
        phase: "03",
        title: "Optimize product discovery",
        body: "GraphQL query shape and result rendering were tuned around the search path where conversion friction is most visible.",
      },
      {
        phase: "04",
        title: "Connect cart and shipping",
        body: "Optimistic cart updates stay responsive while Shopify remains authoritative for lines, totals, and shipping calculations.",
      },
    ],
    architecture: [
      {
        layer: "Storefront",
        label: "Hydrogen / Remix",
        detail: "Server-rendered routes with nested data loading and commerce-aware caching.",
      },
      {
        layer: "Customer data",
        label: "Shopify Storefront API",
        detail: "Products, collections, search, variants, and cart mutations over GraphQL.",
      },
      {
        layer: "Privileged operations",
        label: "Shopify Admin API",
        detail: "Server-only access for operations that must never expose elevated credentials.",
      },
      {
        layer: "Commerce",
        label: "Shopify checkout",
        detail: "Payments, tax, orders, and fulfillment remain on mature platform infrastructure.",
      },
    ],
    features: [
      {
        title: "Purpose-built storefront UI",
        body: "The customer experience is composed from custom components rather than constrained by a purchased theme.",
      },
      {
        title: "Fast product search",
        body: "Route-specific GraphQL queries keep discovery payloads focused and responsive.",
      },
      {
        title: "Shipping-aware cart",
        body: "Customers see cart state and shipping feedback before committing to checkout.",
      },
    ],
    challenges: [
      {
        title: "GraphQL over-fetching",
        body: "Each route requests only the fields it renders so catalogue growth does not inflate every payload.",
      },
      {
        title: "Cart consistency",
        body: "Optimistic updates keep interactions immediate while server reconciliation preserves Shopify as the source of truth.",
      },
      {
        title: "Variant complexity",
        body: "The selector prevents impossible option combinations and keeps availability legible as dimensions multiply.",
      },
    ],
    links: [
      { label: "Visit live site", href: "https://suamesafit.com" },
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/sua-mesa-fit",
      },
    ],
  },
  {
    slug: "markado",
    title: "Markado",
    tagline: "Service scheduling with a real calendar and payments",
    index: "01",
    year: "2025",
    role: "Full-stack product engineering",
    timeline: "Ongoing",
    team: "Focused product team",
    description:
      "A booking website where a professional shares one link, clients pick a free time slot, and the meeting plus the payment are handled automatically.",
    problem:
      "Booking a service still runs on message threads. Someone asks for a time, the provider checks a calendar, both sides go back and forth, and payment happens somewhere else. Every manual handoff creates room for double bookings, forgotten meetings, and unpaid sessions.",
    approach:
      "The product uses one scheduling surface as the source of truth for availability, the calendar event, and the payment. A provider defines working rules once. Every free slot, Google Calendar entry, Meet link, and Stripe checkout derives from those rules instead of being coordinated by hand.",
    outcome:
      "A conversation becomes a confirmed, paid, calendar-synced appointment in about thirty seconds, with no manual step for the provider.",
    category: "product",
    tags: ["Booking", "Payments", "Automation"],
    stack: [
      "Next.js",
      "TypeScript",
      "tRPC",
      "Prisma",
      "PostgreSQL",
      "Stripe",
      "Google Calendar",
      "Docker",
    ],
    visual: "calendar",
    cover: {
      src: "/projects/markado/agendamentos.png",
      alt: "Markado appointments dashboard",
      width: 1440,
      height: 900,
    },
    screenshots: [
      {
        src: "/projects/markado/agendamentos.png",
        alt: "Markado appointments dashboard",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/markado/disponibilidade.png",
        alt: "Markado weekly availability editor",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/markado/booking-page.png",
        alt: "Markado public booking page as seen by a client",
        width: 1440,
        height: 900,
      },
      {
        src: "/projects/markado/servicos.png",
        alt: "Markado booking form question editor",
        width: 1440,
        height: 900,
      },
    ],
    process: [
      {
        phase: "01",
        title: "Map every booking state",
        body: "Requested, confirmed, paid, rescheduled, cancelled, and no-show states were defined before the database schema so the product could recover cleanly from every transition.",
      },
      {
        phase: "02",
        title: "Model availability first",
        body: "Availability became a pure server-side function of working rules, calendar events, buffers, notice periods, and timezone instead of UI state.",
      },
      {
        phase: "03",
        title: "Layer integrations safely",
        body: "Google OAuth, Calendar read/write, Meet conferencing, and Stripe were added behind separate boundaries so one provider failure cannot corrupt the full booking flow.",
      },
      {
        phase: "04",
        title: "Automate delivery",
        body: "Type checking, linting, tests, container builds, and deployment run through the delivery pipeline so shipping is repeatable rather than ceremonial.",
      },
    ],
    architecture: [
      {
        layer: "Client",
        label: "Next.js App Router",
        detail: "Server-rendered booking pages with an interactive slot selection surface.",
      },
      {
        layer: "API",
        label: "tRPC",
        detail: "One end-to-end typed contract between product UI and backend procedures.",
      },
      {
        layer: "Data",
        label: "PostgreSQL + Prisma",
        detail: "Versioned relational models for users, working rules, event types, and bookings.",
      },
      {
        layer: "Integrations",
        label: "Google Calendar / Meet · Stripe",
        detail: "Calendar truth, automatic conferencing, checkout, and webhook confirmation.",
      },
    ],
    features: [
      {
        title: "Live availability engine",
        body: "Slots are computed against real calendar data, timezones, buffers, and notice periods rather than exposed as a static list.",
      },
      {
        title: "Automatic meeting setup",
        body: "A confirmed booking creates the calendar event and conferencing details for both sides.",
      },
      {
        title: "Payment inside the flow",
        body: "Checkout happens before confirmation, so a reserved slot and a paid slot cannot drift apart.",
      },
    ],
    challenges: [
      {
        title: "Timezone correctness",
        body: "Every moment is stored in UTC and converted only at the display edge with the intended timezone captured explicitly.",
      },
      {
        title: "Simultaneous booking attempts",
        body: "Availability is revalidated during the final transaction so two clients cannot silently claim the same slot.",
      },
      {
        title: "External API failure",
        body: "Calendar and payment failures remain isolated and visible instead of leaving a booking in an unknown state.",
      },
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/BenitoPedro13/markado",
      },
    ],
  },
  {
    slug: "video-converter",
    title: "Video Converter",
    tagline: "Heavy, bursty video work split off behind a queue, so one upload never freezes the app",
    index: "19",
    year: "2024",
    role: "Solo architecture and development",
    timeline: "2024 — 3-month build, open source",
    team: "Solo",
    description:
      "A microservices pipeline that turns a video upload into an MP3 without ever blocking the request: a gateway accepts the file and returns immediately, a message goes onto RabbitMQ, and a dedicated converter does the transcoding whenever it has capacity — so conversion capacity scales on its own and a crashed worker means a retried message, not a lost file.",
    problem:
      "Converting video is slow and CPU-hungry. Done inside the web request, one upload blocks the server, the user watches a spinner, and a browser timeout loses the whole job. Scaling that naive design means scaling the entire application just to buy more conversion capacity, even though the API itself is cheap and constant.",
    approach:
      "The system is split into small services that talk through a message queue instead of calling each other directly. The gateway is the only public entry point: it validates the request, stores the file, publishes a job, and returns. A converter service consumes those jobs whenever it has capacity, runs the transcode, and publishes a completion message that a notification service reacts to. None of them call each other synchronously on the heavy path, so 'work requested' is fully decoupled from 'work performed' — the one thing that makes the converter scalable on its own. Large files go to MongoDB GridFS, which chunks them across documents so an upload or result is streamed rather than held whole in memory; the relational data — users, jobs, statuses — stays in PostgreSQL.",
    outcome:
      "Uploads return instantly, conversion capacity scales independently of the web tier, and a worker crash re-queues the message instead of dropping the file. The whole stack comes up with one Docker Compose command, every service ships as an image with health checks and Kubernetes manifests, and an end-to-end test drives a real upload through a real queue and both databases rather than mocking them.",
    category: "product",
    tags: ["Microservices", "Message Queues", "Kubernetes"],
    stack: ["NestJS", "Next.js", "RabbitMQ", "PostgreSQL", "MongoDB GridFS", "Docker", "Kubernetes", "TypeScript"],
    visual: "microservices",
    cover: {
      src: "/projects/video-converter/dashboard.png",
      alt: "Video Converter dashboard — an upload dropzone titled 'Video to MP3 Converter', with 'Upload a video file to convert it to MP3 audio'",
      width: 1440,
      height: 900,
    },
    screenshots: [
      { src: "/projects/video-converter/login.png", alt: "The sign-in page — the gateway validates authentication before any upload is accepted", width: 1440, height: 900 },
      { src: "/projects/video-converter/ready.png", alt: "A video file selected and ready, with the 'Convert to MP3' action", width: 1440, height: 900 },
      { src: "/projects/video-converter/converting.png", alt: "A real upload in progress — the file is queued and shows 'Converting…' while a worker transcodes it off the request path", width: 1440, height: 900 },
    ],
    process: [
      { phase: "01", title: "Find the bottleneck first", body: "A naive single-service version was profiled before anything was split. The conversion step dominated everything, which is what justified microservices — they were a measured conclusion, not a starting assumption." },
      { phase: "02", title: "Design the message contracts", body: "The payloads on the wire were written before any service was extracted. In a queue-based system the message contract is the real API, so it was designed deliberately rather than falling out of the code." },
      { phase: "03", title: "Extract one service at a time", body: "Auth first, then conversion, then notifications. Each extraction kept the system running, so there was never a big-bang rewrite to debug." },
      { phase: "04", title: "Containerise and orchestrate", body: "Every service ships as a Docker image with health checks; Kubernetes manifests then define replicas, resources and restart behaviour." },
      { phase: "05", title: "Prove it end to end", body: "An end-to-end test uploads a real file and asserts the MP3 comes back, exercising the queue and both databases rather than stubs." },
    ],
    architecture: [
      { layer: "Client", label: "Next.js frontend", detail: "Upload UI with job-status polling and download of the finished audio — a deliberately thin surface over the pipeline." },
      { layer: "Edge", label: "API Gateway (NestJS)", detail: "The single public entry point: validates requests, checks auth, publishes jobs, and never blocks on conversion." },
      { layer: "Identity", label: "Auth service", detail: "Owns users and tokens so no other service touches credentials." },
      { layer: "Async", label: "RabbitMQ", detail: "Durable queues decouple request from processing and provide retries and backpressure for free." },
      { layer: "Workers", label: "Converter + Notification services", detail: "Independently scalable consumers: conversion runs off queue depth, notifications fire on completion events." },
      { layer: "Storage", label: "PostgreSQL + MongoDB GridFS", detail: "Relational data for users and jobs; chunked binary storage for the media itself, streamed rather than held in memory." },
    ],
    features: [
      { title: "Non-blocking uploads", body: "The request returns as soon as the file is safely stored and the job is queued." },
      { title: "Independent scaling", body: "Add converter replicas without touching the API tier — the whole reason for the split." },
      { title: "Automatic retries", body: "A worker crash re-queues the message instead of dropping the job." },
      { title: "Completion notifications", body: "A dedicated service watches for finished jobs and tells the user when the file is ready." },
    ],
    challenges: [
      { title: "At-least-once delivery means idempotency", body: "Queues can deliver a job twice, so consumers check job state before working — reprocessing a message is harmless by construction, not by luck." },
      { title: "Six moving parts, one command", body: "A distributed system is hostile to onboarding, so Docker Compose brings the entire stack up with one command and seeded data." },
      { title: "Tracing a failure across services", body: "A job id propagates through every message, so a single upload can be followed across the gateway, converter and notification service." },
    ],
    links: [
      { label: "View source", href: "https://github.com/BenitoPedro13/video-converter" },
    ],
  },
] as const;

export function getStudioProject(slug: string) {
  return STUDIO_PROJECTS.find((project) => project.slug === slug);
}

/** The About page's values chips. Verbatim from the brand identity — these are
 * named words, not a paraphrasable list (CLAUDE.md §0). */
export const STUDIO_VALUES = [
  "Clarity",
  "Craft",
  "Integrity",
  "Quiet confidence",
  "Long-term thinking",
  "Respect for attention and time",
] as const;

export type StudioPillar = {
  /** Also the traveling token on `/about`: A hands off to B, and B to the 0
   * that closes the page. Change one and the handoff has nothing to carry. */
  id: string;
  title: string;
  lead: string;
  titleLine: string;
  roles: readonly string[];
  paragraphs: readonly string[];
};

/** Moved out of `src/app/about/page.tsx` when the page became a morph stage —
 * two components read it now, so a route file is no longer its right home. */
// Two disciplines of Benito's solo studio; these are not separate people.
export const STUDIO_PILLARS: readonly StudioPillar[] = [
  {
    id: "A",
    title: "Strategy, Content & Brand Identity",
    lead: "Benito Pedro Xavier",
    titleLine: "Founder · Strategy & Design",
    roles: ["Client Consultation", "Content Strategy", "Brand Identity", "Web Design"],
    paragraphs: [
      "Work directly with Benito to define the audience, offer and scope before production begins.",
      "Research and clear positioning guide the brand, website and content plan. Each deliverable has a purpose and an agreed place in the project.",
      "Social media strategy connects buyer questions to a practical calendar and a measurement plan. Ongoing production and publishing are scoped separately.",
    ],
  },
  {
    id: "B",
    title: "Architecture & Full-Stack Development",
    lead: "Benito Pedro Xavier",
    titleLine: "Founder · Engineering & Delivery",
    roles: ["Software Engineering", "API Architecture", "Full-Stack Development", "Web Design"],
    paragraphs: [
      "The same person who helps define the project designs and builds the system.",
      "Benito handles interfaces, APIs and data architecture with the project's actual workflow and constraints in view.",
      "A clear scope, considered implementation and honest handover keep the work understandable from the first conversation through delivery.",
    ],
  },
] as const;
