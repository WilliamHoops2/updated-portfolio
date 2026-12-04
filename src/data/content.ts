import { INK, INK_LIFT, ORCHID } from "../lib/palette";

/** Site root: "/" in dev, "/updated-portfolio/" on GitHub Pages (see vite.config.ts). */
const BASE = import.meta.env.BASE_URL;
// ─────────────────────────────────────────────────────────────
//  EDIT ME — everything shown on the site lives in this file.
// ─────────────────────────────────────────────────────────────

/** Which illustrated placeholder screen to draw when no real screenshot is given. */
export type ArtVariant = "splash" | "cards" | "timer" | "scan" | "chart" | "waves" | "list";

export interface GalleryItem {
  variant: ArtVariant;
  caption: string;
  /**
   * Optional real screenshot, e.g. "/projects/charmz/home.png"
   * (put the file in the `public/projects/charmz/` folder).
   * If omitted, or if the file is missing, the illustrated placeholder is shown.
   */
  src?: string;
  /**
   * Optional short screen recording, e.g. "/projects/charmz/demo.mp4". Plays muted on a loop
   * in the hover preview and the project view; `src` doubles as its poster image.
   */
  video?: string;
}

export type ProjectKind = "app" | "game" | "research";

export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  /** One-liner shown on cards and at the top of an opened project. */
  blurb: string;
  /** Longer description shown when the project is opened. */
  overview: string;
  role: string;
  /** "My role" bullets and "What I learned" text in the opened project. */
  myRole?: string[];
  learned?: string;
  platform: string;
  highlights: string[];
  gallery: GalleryItem[];
  tags: string[];
  /** Two colours for the gradient and placeholder screens. */
  colors: [string, string];
  /** Optional external link (App Store, GitHub, live site…). Shows a "Visit" button. */
  href?: string;
  /** Featured projects get a card in the "Selected work" row near the top. */
  featured?: boolean;
  /** Decides the group in the index and the shape of the media frames. Defaults to "app". */
  kind?: ProjectKind;
}

export interface Social {
  label: string;
  href: string;
}

export interface Update {
  date: string;
  tag: string;
  title: string;
  href?: string;
}

export const profile = {
  name: "William",
  handle: "williamsilvanoangga",
  display: "William Silvano Angga",
  role: "iOS engineer",
  greeting: "Scroll down and I'll show you around.",
  greetingReturn: "Oh hi, you're back. Want the tour again?",
  hint: "Move your cursor around, or click anywhere.",
  titleLines: ["Design &", "Engineering"],
  tagline: "Small apps, built with care.",
  intro:
    "I'm an iOS engineer who loves building apps making something that people will enjoy using, with a focus on SwiftUI and the whole Apple ecosystem.",
  email: "williamsilvano11@gmail.com",
  location: "Bali, ID",
  place: ["Bali", "Indonesia"],
  timezone: "Asia/Makassar",
  timezoneLabel: "GMT+8",
  year: 2026,
  socials: [
    { label: "GitHub", href: "https://github.com/WilliamHoops2" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/william-silvano-angga/" },
  ] satisfies Social[],
};

/** The scrolling strip under the hero: tools in the grotesk, interests set apart in italic serif. */
export const ticker = [
  { label: "SwiftUI" },
  { label: "Chess", interest: true },
  { label: "TypeScript" },
  { label: "Basketball", interest: true },
  { label: "iOS" },
  { label: "Slam Dunk", interest: true },
  { label: "React" },
  { label: "Vagabond", interest: true },
  { label: "Core ML" },
  { label: "Stocks", interest: true },
  { label: "WidgetKit" },
  { label: "Crypto", interest: true },
];

/** The word that rolls after "I make" in the hero. */
export const heroWords = ["apps", "games", "widgets"];

export const statement = {
  before: "A builder, but will forever be",
  highlight: "A Learner.",
};

/** Short paragraphs under the statement. Rewrite these in your own voice. */
export const about = [
  "I'm William, an iOS engineer and recent graduate of the Apple Developer Academy Bali Cohort 2026. I got started on coding by learning different languages in university in Bina Nusantara University, and ended up using mostly TypeScript and React developing websites, and now I'm all in on SwiftUI, building apps on iOS that are useful and fun.",
];

/** The about section's timeline. */
export const path = [
  {
    when: "2022 – 2023",
    title: "Programmer & Coding Instructor - KodeKiddo",
    image: `${BASE}path/tutor.jpg`,
    alt: "William teaching a coding class",
    text: "Taught mobile, web and game development to everyone from elementary students to teachers.",
    points: [
      "Planned each semester's curriculum with a coworker",
      "Taught basic to advanced programming in Java, JavaScript, SQL and more",
      "Helped attract new students and keep existing ones",
      "Trained teachers across Indonesia in computer science and AI (KOMINFO program)",
    ],
  },
  {
    when: "2023",
    title: "Graduated From Bina Nusantara University",
    image: `${BASE}path/graduation.jpg`,
    alt: "William at graduation",
    text: "Bachelor of Computer Science, GPA 3.91.",
    points: [
      "Studied in Malang, 2019 – 2023",
      "Regional President, Binus Basketball Malang (2021 – 2022): led the club and ran events with Jakarta and Bandung",
      "Committee member and coordinator (2020): organized practices, events and community service",
    ],
  },
  {
    when: "2024 – 2025",
    title: "Renewable Energy (Wood Pellets) - My own business",
    image: `${BASE}path/business.jpg`,
    alt: "Wood pellets at a renewable energy supplier",
    text: "A friend and I started a renewable energy company focused on wood pellets, as demand grew during the war between Russia and Ukraine.",
    points: [
      "Sourced from suppliers and found buyers",
      "Negotiated deals and planned cash flow",
      "Learned to spot and make use of supply and demand",
    ],
  },
  {
    when: "2026",
    title: "iOS Engineer - Apple Developer Academy",
    image: `${BASE}path/academy.jpg`,
    alt: "William at the Apple Developer Academy in Bali",
    text: "Built projects as an iOS engineer while learning SwiftUI, design and project management, alongside real partners from outside the Academy.",
    points: [
      "SwiftUI, RealityKit, Core ML, WidgetKit and other Apple frameworks",
      "Shipped multiple projects to TestFlight and the App Store",
      "Worked with different teams and stakeholders across many projects",
    ],
  },
];

/** Tools grouped by what they are for. Taken from the tags on your projects. */
export const toolkit = [
  { label: "Apple", items: ["SwiftUI", "SwiftData", "WidgetKit", "ActivityKit", "RealityKit", "Core ML", "Vision"] },
  { label: "Web", items: ["TypeScript", "React", "Vite"] },
  { label: "Games", items: ["Godot 4", "GDScript"] },
  { label: "Other", items: ["Lottie"] },
];

/** Small labelled facts shown under the about copy. */
export const facts = [
  { label: "Now", value: "SwiftUI at the Apple Developer Academy, Bali" },
  { label: "Off the clock", value: "Hoops, chess, manga, markets" },
  { label: "Method", value: "Sketch, build, ship" },
];

/** Dated cards, in the style of a "latest news" row. Edit freely. */
export const updates: Update[] = [
  { date: "10.30.26", tag: "Portfolio", title: "Launched this portfolio, built with React and TypeScript." },
  { date: "2026", tag: "Learning", title: "Diving deep into SwiftUI at the Apple Developer Academy in Bali." },
  {
    date: "Now",
    tag: "Availability",
    title: "Open to new projects and collaborations. Say hello.",
    href: "#contact",
  },
];

/** What the mascot says as you scroll. */
export const tour = {
  statement: "That's the short version of me.",
  interests: "Now the fun part: what I do off the clock.",
  code: "Started on the web, now all in on SwiftUI.",
  ecosystem: "Tap a framework to see where I've used it.",
  chess: "White to move. Can you spot the mate in one?",
  hoop: "Hold to charge, release in the green zone.",
  market: "Real data: the IDX Composite and Bitcoin. Not financial advice!",
  manga: "Slam Dunk and Vagabond. Great taste, if I say so myself.",
  work: "Everything else is in this list. Click a row to open it.",
  updates: "A few recent bits.",
  contact: "Write me anytime. Click and it's copied.",
  idle: "Psst. You can grab me.",
  grabbed: "Wheee!",
  dropped: "Thanks for the ride.",
  /** One is picked at random when you press "Do a trick". */
  tricks: ["Slam dunk!", "Checkmate!", "To the moon!", "Ship it!", "Ta-da!"],
};

// Drafted from the apps in your "Apple Projects" folder.
// The highlights (and the game overviews) are placeholders: rewrite them in your own words.
export const projects: Project[] = [
  {
    id: "terraloka",
    title: "Terraloka",
    category: "iOS App · Group Project",
    year: "2026",
    blurb: "A soil health check that takes minutes instead of weeks.",
    overview:
      "A field helper mounts the phone on a microscope and follows a guided scan of a soil sample. The app counts the microbes that indicate soil health, tells the farmer what to do next in the same visit, and logs the data for each plot.",
    role: "Hardware & development",
    myRole: [
      "Worked on the app, mostly the front end and the MapKit farm plots",
      "Helped develop the microscope's hardware and IoT",
    ],
    learned:
      "Keeping two users in sync in one app isn't easy. I also designed and 3D printed my first IoT stage, which moves the sample slide under the microscope automatically.",
    platform: "iOS",
    highlights: [
      "A guided scan that follows the slide column by column and says which knob to turn.",
      "Live counts of organisms, with a run map of where each one was found.",
      "A plain-language soil result with recommended actions, built for rice paddy soil.",
    ],
    gallery: [
      { variant: "scan", caption: "Plots map", src: `${BASE}projects/terraloka/scan.jpg` },
      { variant: "chart", caption: "Recommendations", src: `${BASE}projects/terraloka/result.jpg` },
      { variant: "scan", caption: "Live scan", src: `${BASE}projects/terraloka/live-1.jpg` },
      { variant: "scan", caption: "Counting organisms", src: `${BASE}projects/terraloka/live-2.jpg` },
      { variant: "chart", caption: "Soil score", src: `${BASE}projects/terraloka/summary.jpg` },
    ],
    tags: ["SwiftUI", "Vision", "AVFoundation", "Core ML", "Foundation Models", "MapKit"],
    colors: [INK, ORCHID],
    featured: true,
  },
  {
    id: "jinri",
    title: "JinRi",
    category: "iOS & macOS App · Solo Project",
    year: "2026",
    blurb: "A traditional Chinese tear-off calendar for your iPhone and Mac.",
    overview:
      "Inspired by the calendars in my grandparents' home. You tear off each day and draw on the page to mark events, and it all shows up in widgets.",
    role: "Design & development",
    myRole: [
      "Developed it solo with the help of AI",
    ],
    learned:
      "How to sync with and without CloudKit. When iCloud storage is full, paired devices sync directly over Bluetooth and the local network.",
    platform: "iOS, macOS",
    highlights: [
      "A tear-off page with page-curl and haptic feedback, mirrored in a home-screen widget.",
      "Brush and eraser drawing straight on each day's page, with undo.",
      "Daily 宜/忌 almanac built on the 建除十二神 day officers, in a standalone Swift package with tests.",
      "Sync through private iCloud (CloudKit), or directly between nearby devices over Multipeer when iCloud isn't available.",
    ],
    gallery: [
      { variant: "splash", caption: "Today and the month", src: `${BASE}projects/jinri/light.jpg` },
      { variant: "cards", caption: "Home-screen widgets", src: `${BASE}projects/jinri/widgets.jpg` },
      { variant: "waves", caption: "Brush on the page", src: `${BASE}projects/jinri/dark.jpg` },
    ],
    tags: ["SwiftUI", "WidgetKit", "CloudKit", "App Intents"],
    colors: [INK, ORCHID],
    href: "https://github.com/WilliamHoops2/JinRi",
  },
  {
    id: "charmz",
    title: "Charmz",
    category: "iOS App · Group Project",
    year: "2026",
    blurb: "Turn photos into charms, then trade them or hang them on a 3D bag.",
    overview:
      "A community challenge project inspired by Black Hand Gang Bali and their cyanotype collages. You cut objects out of your photos, combine them into charms with their own stories, and hang them on your bag.",
    role: "Development",
    myRole: [
      "Built the 3D bag and the 3D charms that hang on it",
      "Handled the collage process",
      "Added the haptics and physics on the bag, scraps and pile pages",
    ],
    learned:
      "How to bring 3D into an iOS app with RealityKit. The collage was a fun challenge too, since large pictures could overload memory and make images disappear.",
    platform: "iOS",
    highlights: [
      "A 3D keychain with physics-driven swinging and haptic feedback.",
      "A drag-and-drop collage board for arranging your charms.",
      "Nearby trading between two devices, no accounts needed.",
    ],
    gallery: [
      { variant: "splash", caption: "Home", src: `${BASE}projects/charmz/home.jpg` },
      { variant: "cards", caption: "My Bag", src: `${BASE}projects/charmz/bag.jpg` },
      { variant: "cards", caption: "Scraps", src: `${BASE}projects/charmz/scraps.jpg` },
      { variant: "list", caption: "Backpack", src: `${BASE}projects/charmz/trade.jpg` },
    ],
    tags: ["SwiftUI", "RealityKit", "Lottie"],
    colors: [INK, ORCHID],
    featured: true,
  },
  {
    id: "chessup",
    title: "ChessUp",
    category: "iOS App · Solo Project",
    year: "2026",
    blurb: "Play against chess bots on a real board, using your iPhone camera.",
    overview:
      "An Apple Developer Academy project to learn machine learning on iOS. The app watches your board, reads your moves and speaks the opponent's move aloud.",
    role: "Design & development",
    myRole: [
      "Designed and developed it on my own",
    ],
    learned:
      "How to develop and use machine learning, from CNNs and YOLO to open source models that detect the board, pieces and moves. It's still a work in progress.",
    platform: "iOS",
    highlights: [
      "On-device piece detection using Core ML and Vision.",
      "Engine analysis with spoken move announcements.",
      "Designed around a simple overhead camera angle.",
    ],
    gallery: [
      { variant: "scan", caption: "Welcome", src: `${BASE}projects/chessup/welcome.jpg` },
      { variant: "chart", caption: "Choose a side", src: `${BASE}projects/chessup/side.jpg` },
      { variant: "list", caption: "Difficulty", src: `${BASE}projects/chessup/difficulty.jpg` },
      { variant: "scan", caption: "Live board detection", src: `${BASE}projects/chessup/detect.jpg` },
    ],
    tags: ["Core ML", "Vision", "AVFoundation"],
    colors: [INK_LIFT, ORCHID],
    featured: true,
  },
  {
    id: "fisch",
    title: "fisch",
    category: "iOS App · Group Project",
    year: "2026",
    blurb: "A pomodoro timer with pets that grow as you focus.",
    overview:
      "An Apple Developer Academy group project built around widgets. Focus sessions, with optional app blocking, earn EXP that helps your pets grow and evolve, right in your widgets and Live Activities.",
    role: "Design & development",
    myRole: [
      "Designed the app layout and drew the pets, buttons and icons",
      "Worked on the tech side too, mostly the widgets and Live Activity",
    ],
    learned:
      "Design, from layouts and assets to color, thanks to teammates with design backgrounds. It was also my first time building iOS widgets.",
    platform: "iOS",
    highlights: [
      "A Live Activity timer on the lock screen and Dynamic Island.",
      "Home-screen widgets that show your pet's progress.",
      "Hand-made pixel-art animations.",
    ],
    gallery: [
      { variant: "timer", caption: "Focus session", src: `${BASE}projects/fisch/focus.jpg` },
      { variant: "splash", caption: "Your pet", src: `${BASE}projects/fisch/home.jpg` },
      { variant: "chart", caption: "Pet collection", src: `${BASE}projects/fisch/pets.jpg` },
      { variant: "cards", caption: "Home-screen widgets", src: `${BASE}projects/fisch/widgets.jpg` },
    ],
    tags: ["SwiftUI", "WidgetKit", "Live Activities"],
    colors: [INK, ORCHID],
    featured: true,
  },
  {
    id: "tantrum-noya",
    title: "TantrumNoYa",
    category: "iOS App · Group Project",
    year: "2026",
    blurb: "A hands-free companion for teachers of special needs students.",
    overview:
      "An Apple Developer Academy group project that gives teachers personalized steps to calm an overwhelmed child. They listen through AirPods and nod to hear the next step.",
    role: "Development",
    myRole: [
      "Built the AirPods head-movement controls",
      "Helped build and tune the recommendation system",
    ],
    learned:
      "How Apple devices can work together without touching the screen, and how to rank recommendations for each child with a point system.",
    platform: "iOS",
    highlights: [
      "Step-by-step guidance built for stressful moments.",
      "Quick access through Shortcuts and AirPods gestures.",
      "Data stays on the device with SwiftData.",
    ],
    gallery: [
      { variant: "splash", caption: "Meet Noya", src: `${BASE}projects/tantrum-noya/intro.jpg` },
      { variant: "list", caption: "Head-nod control", src: `${BASE}projects/tantrum-noya/nod.jpg` },
      { variant: "cards", caption: "Calm-down steps", src: `${BASE}projects/tantrum-noya/home.jpg` },
    ],
    tags: ["SwiftData", "App Intents", "AirPods"],
    colors: [INK_LIFT, ORCHID],
  },
  {
    id: "metrognome",
    kind: "game",
    title: "Metrognome",
    category: "Game · Godot 4",
    year: "2026",
    blurb: "A runner where a gnome dashes through a train past passengers and their bags.",
    overview:
      "A running game built in Godot 4. A gnome races down a train carriage, jumping and sliding past obstacles as the pace picks up, until a final punching showdown.",
    role: "Design & development",
    platform: "Godot 4",
    highlights: [
      "Double jump, slide and mid-air dive, with on-screen touch controls.",
      "Passengers, bags and spills to dodge, with speed that ramps up to a cap.",
      "A progress bar, cutscenes and a final punching showdown.",
    ],
    gallery: [
      { variant: "splash", caption: "Start", src: `${BASE}projects/metrognome/start.jpg` },
      { variant: "cards", caption: "Over the seats", src: `${BASE}projects/metrognome/jump.jpg` },
      { variant: "list", caption: "Under the bags", src: `${BASE}projects/metrognome/slide.jpg` },
      { variant: "waves", caption: "Final showdown", src: `${BASE}projects/metrognome/fight.jpg` },
    ],
    tags: ["Godot 4", "GDScript"],
    colors: [INK, ORCHID],
  },
  {
    id: "parking-freak",
    kind: "game",
    title: "My Uncle's a Parking Freak",
    category: "Game · Godot 4",
    year: "2026",
    blurb: "A Block Blast-style puzzle where you drag vehicles onto a parking grid.",
    overview:
      "A Godot 4 puzzle game in the Block Blast style, with parking as the theme. You place vehicles on an 8×8 grid while more arrive along queue lanes.",
    role: "Design & development",
    platform: "Godot 4",
    highlights: [
      "Drag to place on an 8×8 grid, with ghost previews and vehicle rotation.",
      "Vehicles with non-rectangular footprints.",
      "A weighted spawn system with convoy events.",
    ],
    gallery: [
      { variant: "cards", caption: "Title screen", src: `${BASE}projects/parking-freak/start.jpg` },
      { variant: "cards", caption: "In play", src: `${BASE}projects/parking-freak/play.jpg` },
      { variant: "cards", caption: "Rain event", src: `${BASE}projects/parking-freak/rain.jpg` },
      { variant: "cards", caption: "President event", src: `${BASE}projects/parking-freak/president.jpg` },
    ],
    tags: ["Godot 4"],
    colors: [INK_LIFT, ORCHID],
  },
];
