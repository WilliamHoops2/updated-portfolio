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
  /** "My role" and "What I learned" text in the opened project. A blank line starts a new paragraph. */
  myRole?: string;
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
  "I'm William, an iOS engineer and recent graduate of the Appple Developer Academy Bali Cohort 2026. I got started on coding by learning different languages in university in Bina Nusantara Univeristy, and ended up using mostly TypeScript and React developing websites, and now I'm all in on SwiftUI, building apps on iOS that's useful and fun.",
];

/** The about section's timeline. Drafted from your projects: fix the wording and dates to match your real path. */
export const path = [
  {
    when: "2021 – 2022",
    title: "Coding  - KodeKiddo",
    image: `${BASE}path/tutor.jpg`,
    alt: "William teaching a coding class",
    text: "My first job in tech was an internship teaching others to code. Explaining the same idea five different ways taught me to really understand it.",
    points: ["Taught beginners the basics of programming", "Broke big problems into small steps", "Learned patience and clear communication"],
  },
  {
    when: "Late 2023",
    title: "Graduated From Bina Nusantara University",
    image: `${BASE}path/graduation.jpg`,
    alt: "William at graduation",
    text: "I finished university and left with a degree and a habit of building things on the side. That is where my taste for simple, clean interfaces started.",
    points: ["Finished my degree in late 2023", "Built web projects outside of class", "Decided to try building something of my own"],
  },
  {
    when: "2024 – 2025",
    title: "Renewable Energy (Wood Pellets) - My own business",
    image: `${BASE}path/business.jpg`,
    alt: "Wood pellets at a renewable energy supplier",
    text: "I ran my own company in renewable energy, mostly wood pellets. It was a crash course in how real businesses work, far from a code editor.",
    points: ["Sourced from suppliers and found buyers", "Negotiated deals and planned cash flow", "Made decisions with incomplete information"],
  },
  {
    when: "2026",
    title: "iOS Engineer - Apple Developer Academy",
    image: `${BASE}path/academy.jpg`,
    alt: "William at the Apple Developer Academy in Bali",
    text: "Now I am back to building full time in Bali, learning SwiftUI alongside a team of designers and developers. I bring the business side with me.",
    points: ["SwiftUI, RealityKit, Core ML and WidgetKit", "Shipped Charmz, ChessUp and fisch", "Working in a team on real product briefs"],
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
    blurb: "An app that helps farmers and field workers check soil health by analyzing the microorganisms inside a soil sample, turning a process that takes weeks into minutes.",
    overview:
      "Terraloka helps farmers and field helpers. A field helper mounts the phone on a microscope, follows a guided scan of a soil sample, and the app counts the microbes that indicate soil health. The farmer gets a result and what to do next during the same visit. Data is also logged and kept for each farmer on each of their plots.",
    role: "Hardware & development",
    myRole:
      "I developed the app software, mostly the front end and the MapKit implementation that plots the farmer's land, and I also helped develop the hardware and IoT used for the microscope.",
    learned:
      "Connecting two users in one app isn't an easy feat: things need to be synchronized to work together between the two sides. This project was also the first time I tried designing an IoT stage and 3D printing it. We ended up using it to move the sample slide automatically to help with the soil analysis under the microscope.",
    platform: "iOS",
    highlights: [
      "A guided scan that follows the slide column by column and says which knob to turn.",
      "Live counts of organisms, with a run map of where each one was found.",
      "A plain-language soil result with recommended actions, built for rice paddy soil.",
    ],
    gallery: [
      { variant: "scan", caption: "Plots map", src: `${BASE}projects/terraloka/scan.jpg` },
      { variant: "chart", caption: "Recommendations", src: `${BASE}projects/terraloka/result.jpg` },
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
    blurb: "A traditional Chinese tear-off calendar made digital, which you can write on and tear off every day on your phone through widgets.",
    overview:
      "JinRi is a solo project inspired by the calendars I used to see in my grandparents' home as a kid. Wanting to relive that experience, I made an app that brings that calendar to your iPhone and MacBook. You tear off each day and mark events by drawing on the calendar as you would on the real one, and it all shows on the widgets as well.",
    role: "Design & development",
    myRole:
      "It's an app that I developed solo with the help of AI.",
    learned:
      "The biggest thing I learned was how to sync the calendar's progress between iPhone and Mac, both with and without CloudKit. With CloudKit it's easy: with the same Apple account and available iCloud storage, the data and drawings sync automatically.\n\nProblems arise when the user's iCloud storage is full and progress can't sync. To tackle this I added nearby-device sync: once an iPhone and Mac are paired, they exchange data over Bluetooth and the local network and update automatically, so progress and markings stay in sync.",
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
    blurb: "A charm-collecting app: make charms from pictures and collage them into a Charmz keychain that you can trade and hang on your bag with 3D physics.",
    overview:
      "We made Charmz for the community challenge project, where we collaborated with and were inspired by Black Hand Gang Bali and how they make art with cyanotype, collaging individual pieces into one work. We want people to connect more with what's around them: with Charmz you take pictures, get the object cropped out, and later combine those objects into a charm that hangs as a keychain on your bag. Each charm can also carry lore or notes for its story.",
    role: "Development",
    myRole:
      "My role was fully on the tech side. I developed the 3D bag, turned the charms 3D and made them hang on it, and handled the collaging process as well as the haptics and physics on the bag, scraps and pile pages.",
    learned:
      "The biggest lesson was implementing 3D assets in an iOS app, using RealityKit so the bag turns and can be viewed correctly, and turning 2D pictures into 3D charms when placed on the bag. It was also really fun learning to implement physics and haptics. The collaging process was fun and tough too, because pictures would sometimes overload the memory and cause images and objects to disappear.",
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
    blurb: "Play against bots on a real chessboard by pointing your iPhone camera at it while you play on your own.",
    overview:
      "ChessUp is a solo project from the Apple Developer Academy, made to learn how to use and implement machine learning models in an iOS app. You set up a chessboard and play by yourself while ChessUp watches the board through the camera, sees the pieces and the moves you make, and speaks the opponent's move aloud, so you can play against chess engines on a real board.",
    role: "Design & development",
    myRole:
      "ChessUp is a solo project, so I designed and developed the app on my own.",
    learned:
      "I learned a lot, from app design to implementing machine learning models in an iOS app. The biggest takeaway was learning how to develop and use machine learning, starting with CNNs and YOLO and using open source models to try to detect the chessboard, the pieces and the moves made during a game. The app is still far from finished, and I will keep developing it to dive deeper into AI and ML.",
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
    blurb: "A pomodoro timer app made fun by pets that grow as you focus and learn.",
    overview:
      "fisch is an Apple Developer Academy group project focused on widgets. It helps productivity with a pomodoro timer, with the option of blocking apps while the timer is running. Its unique selling point is the pets, which gain EXP as you finish sessions and in time grow and evolve into new forms. They also live on your phone in widgets and Live Activities.",
    role: "Design & development",
    myRole:
      "I focused mostly on design: I designed the app layout and drew the assets, such as the pets, buttons and icons. I also did part of the tech side, mostly implementing the widgets and Live Activity.",
    learned:
      "I learned a lot about design from teammates with design backgrounds, from app layouts to making assets and choosing an app's colors. This was also the first time I implemented widgets on iOS.",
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
    blurb: "A teaching companion app for teachers of special needs students.",
    overview:
      "TantrumNoYa is an Apple Developer Academy group project that helps teachers calm overwhelmed students with special needs. It gives personalized recommendations and steps for each child, adjusted to their particular needs and wants. Its unique selling point is that it's hands-free: the teacher listens to the recommendations through AirPods and moves to the next step by simply nodding.",
    role: "Development",
    myRole:
      "I implemented the AirPods and hands-free feature that lets the teacher control the app by moving their head, and I also helped build and adjust the recommendation system.",
    learned:
      "This project taught me a lot about how the Apple ecosystem works together and opened my eyes to the possibilities: how AirPods can interact with iOS devices, and how those devices can be used without touching them directly. It also taught me how to give proper recommendations using a point system to work out what's best for each child.",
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
