import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Basketball01Icon, Bitcoin01Icon, BookOpen01Icon, ChessKnightIcon } from "@hugeicons/core-free-icons";
import { tour } from "../data/content";
import { ChessPuzzle } from "./ChessPuzzle";
import { HoopGame } from "./HoopGame";
import { MangaQuiz } from "./MangaQuiz";
import { MarketChart } from "./MarketChart";
import { ScanMascot } from "./fx/ScanMascot";
import type { Silhouette } from "./fx/ScanMascot";

/** Where the mascot sits in its box: centred, as big as fits with room for its floor shadow. */
const place = (w: number, h: number) => ({ s: Math.min(w * 0.75, h * 0.74), cx: w / 2, cy: h * 0.5 });

/** One character, scaled so its ink (not its em box) fills the mascot spot. */
const glyph =
  (ch: string, family: string, weight = 400, scale = 1): Silhouette =>
  (ctx, w, h) => {
    const { s, cx, cy } = place(w, h);
    ctx.font = `${weight} ${s}px ${family}`;
    const m = ctx.measureText(ch);
    const fit = (s * scale) / Math.max(m.actualBoundingBoxLeft + m.actualBoundingBoxRight, m.actualBoundingBoxAscent + m.actualBoundingBoxDescent, 1);
    ctx.font = `${weight} ${s * fit}px ${family}`;
    const n = ctx.measureText(ch);
    ctx.fillText(ch, cx - (n.actualBoundingBoxRight - n.actualBoundingBoxLeft) / 2, cy + (n.actualBoundingBoxAscent - n.actualBoundingBoxDescent) / 2);
  };

const knight = glyph("♞︎", '"Apple Symbols", "Segoe UI Symbol", "Noto Sans Symbols 2", serif');
const bitcoinMark = glyph("₿", 'system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif', 800, 0.52);
const shout = glyph("!?", 'system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif', 800, 0.46);

/** A manga shout bubble with "!?" punched out. (A kanji turned to mush: its strokes run along the scanlines.) */
const burst: Silhouette = (ctx, w, h) => {
  const { s, cx, cy } = place(w, h);
  const points = 24;
  ctx.beginPath();
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2 - Math.PI / 2;
    const r = (s / 2) * (i % 2 ? 0.68 : i % 4 ? 0.88 : 1); // long and short spikes, alternating
    ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  ctx.fill();
  ctx.globalCompositeOperation = "destination-out";
  shout(ctx, w, h);
  ctx.globalCompositeOperation = "source-over";
};

const ball: Silhouette = (ctx, w, h) => {
  const { s, cx, cy } = place(w, h);
  const r = s / 2;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  // Cut the seams out of the ball.
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = r * 0.07;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx - r * 0.62, cy - r * 0.8);
  ctx.quadraticCurveTo(cx - r * 0.18, cy, cx - r * 0.62, cy + r * 0.8);
  ctx.moveTo(cx + r * 0.62, cy - r * 0.8);
  ctx.quadraticCurveTo(cx + r * 0.18, cy, cx + r * 0.62, cy + r * 0.8);
  ctx.stroke();
  ctx.globalCompositeOperation = "source-over";
};

const coin: Silhouette = (ctx, w, h) => {
  const { s, cx, cy } = place(w, h);
  ctx.beginPath();
  ctx.arc(cx, cy, s / 2, 0, Math.PI * 2);
  ctx.fill();
  // A rim and the ₿, punched out of the coin.
  ctx.globalCompositeOperation = "destination-out";
  ctx.lineWidth = s * 0.035;
  ctx.beginPath();
  ctx.arc(cx, cy, s * 0.42, 0, Math.PI * 2);
  ctx.stroke();
  bitcoinMark(ctx, w, h);
  ctx.globalCompositeOperation = "source-over";
};

interface Player {
  id: string;
  /** Arcade name, in the pixel font. */
  tag: string;
  title: string;
  /** What PRESS START boots. */
  kind: string;
  line: string;
  icon: typeof ChessKnightIcon;
  art: Silhouette;
  toy: ReactNode;
}

const PLAYERS: Player[] = [
  {
    id: "chess",
    tag: "CHESS",
    title: "Chess",
    kind: "Puzzle",
    line: "A game that keeps my mind going. Helping me think strategically, looking at things from different point of views as well as thinking steps ahead.",
    icon: ChessKnightIcon,
    art: knight,
    toy: <ChessPuzzle />,
  },
  {
    id: "hoops",
    tag: "HOOPS",
    title: "Basketball",
    kind: "Mini game",
    line: "My first love. A game that will forever be a part of me, I love every aspect of it, the teamwork, the chemistry, the competition, all of it.",
    icon: Basketball01Icon,
    art: ball,
    toy: <HoopGame />,
  },
  {
    id: "crypto",
    tag: "CRYPTO",
    title: "Crypto",
    kind: "Chart",
    line: "In since 2021. I love the tech underneath, the constant innovation and evolution of it and the fact that it helps save me from inflation.",
    icon: Bitcoin01Icon,
    art: coin,
    toy: <MarketChart />,
  },
  {
    id: "manga",
    tag: "MANGA",
    title: "Manga",
    
    kind: "Quiz",
    line: "It takes me to another world and sometimes it makes me more creative.",
    icon: BookOpen01Icon,
    art: burst,
    toy: <MangaQuiz />,
  },
];

/** A line that types itself out. The untyped rest stays in place, transparent, so nothing reflows. */
function Typed({ text }: { text: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(text.length);
      return;
    }
    setN(0);
    let i = 0;
    const id = setInterval(() => {
      setN(++i);
      if (i >= text.length) clearInterval(id);
    }, 18);
    return () => clearInterval(id);
  }, [text]);

  return (
    <p className="mt-5 max-w-[42ch] font-mono text-sm leading-relaxed text-cream/80">
      {text.slice(0, n)}
      <span aria-hidden="true" className="inline-block w-0 text-signal motion-safe:animate-blink">▌</span>
      <span className="text-transparent">{text.slice(n)}</span>
    </p>
  );
}

export function Interests() {
  const [at, setAt] = useState(0);
  const [playing, setPlaying] = useState(false);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const startRef = useRef<HTMLButtonElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const p = PLAYERS[at];

  const pick = (i: number) => {
    setAt(i);
    setPlaying(false);
  };
  // Focus follows the screen swap (and scrolls it into view on phones, where the stage height changes a lot).
  const start = () => {
    setPlaying(true);
    requestAnimationFrame(() => backRef.current?.focus());
  };
  const exit = () => {
    setPlaying(false);
    requestAnimationFrame(() => startRef.current?.focus());
  };

  useEffect(() => {
    if (!playing) return;
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && exit();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing]);

  // The roster is a tab list: arrows, Home and End move through it.
  const onRosterKey = (e: KeyboardEvent) => {
    const last = PLAYERS.length - 1;
    const to = { ArrowRight: at === last ? 0 : at + 1, ArrowLeft: at === 0 ? last : at - 1, Home: 0, End: last }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    pick(to);
    tabs.current[to]?.focus();
  };

  return (
    <section id="interests" data-tour={tour.interests} className="py-14 md:py-16">
      <div className="mx-auto max-w-7xl px-6 md:pr-12 md:pl-12 dock:pl-28">
        <h2 className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] font-bold tracking-tight text-cream">
          Four things I keep <span className="text-signal">coming back to</span>
        </h2>
        <p className="mt-5 max-w-md text-cream/70">Pick a player and press start. Each one boots something to play with.</p>

        {/* The cabinet: a HUD, the roster, then the stage. */}
        <div className="relative mt-10 overflow-hidden rounded-[22px] bg-ink-2 text-cream ring-1 ring-cream/10">
          <div className="flex items-center justify-between gap-4 border-b border-cream/10 px-5 py-3 font-pixel text-xs tracking-wider uppercase md:px-6">
            <span className="text-cream/70">{playing ? `Now playing · ${p.title}` : "Player select"}</span>
            <span className="text-signal motion-safe:animate-blink">Free play</span>
          </div>

          <div role="tablist" aria-label="Hobbies" onKeyDown={onRosterKey} className="grid grid-cols-4 gap-2 border-b border-cream/10 p-3 pt-5 md:gap-3 md:p-4 md:pt-6">
            {PLAYERS.map((q, i) => {
              const on = i === at;
              return (
                <button
                  key={q.id}
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`hobby-${q.id}`}
                  aria-selected={on}
                  aria-controls="hobby-stage"
                  aria-label={q.title}
                  tabIndex={on ? 0 : -1}
                  onClick={() => pick(i)}
                  // Hovering previews a player, like a fighting game's select screen.
                  onPointerEnter={(e) => e.pointerType === "mouse" && !playing && setAt(i)}
                  className={`relative flex flex-col items-center gap-2 rounded-xl px-2 py-3 ring-1 transition md:flex-row md:gap-3 md:px-4 ${
                    on ? "bg-signal text-ink ring-signal" : "text-cream/75 ring-cream/15 hover:bg-cream/5 hover:text-cream"
                  }`}
                >
                  {on && (
                    <span aria-hidden="true" className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-cream px-1.5 py-1 font-pixel text-[9px] leading-none text-ink motion-safe:animate-bob md:left-3 md:translate-x-0">
                      1P
                    </span>
                  )}
                  <HugeiconsIcon icon={q.icon} size={26} aria-hidden="true" className="shrink-0" />
                  <span className="flex flex-col items-center md:items-start">
                    <span className="hidden font-mono text-xs opacity-60 md:block">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-pixel text-xs md:text-sm">{q.tag}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div role="tabpanel" id="hobby-stage" aria-labelledby={`hobby-${p.id}`}>
            {playing ? (
              <div className="p-3 md:p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <button ref={backRef} type="button" onClick={exit} className="px-3 py-2 font-pixel text-xs uppercase ring-1 ring-cream/25 transition hover:bg-cream hover:text-ink">
                    ◀ Back
                  </button>
                  <span className="font-mono text-xs tracking-wider text-cream/50 uppercase">{p.kind} · Esc to exit</span>
                </div>
                <div key={p.id} className="toybox mx-auto w-full max-w-xl motion-safe:animate-crt">
                  {p.toy}
                </div>
              </div>
            ) : (
              <div className="grid lg:min-h-[440px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
                <div className="self-center px-5 pt-8 md:px-10 lg:py-10">
                  <h3 className="font-pixel text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] text-cream [text-shadow:5px_5px_0_#8a4a32]">{p.tag}</h3>
                  <Typed text={p.line} />
                  <button
                    ref={startRef}
                    type="button"
                    onClick={start}
                    className="mt-8 inline-flex items-center gap-3 bg-signal px-6 py-3.5 font-pixel text-sm text-ink uppercase shadow-[5px_5px_0_0_#efe7da] transition-[translate,box-shadow] duration-100 hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[3px_3px_0_0_#efe7da] active:translate-x-[5px] active:translate-y-[5px] active:shadow-none"
                  >
                    <span aria-hidden="true" className="motion-safe:animate-blink">▶</span>
                    Press start
                  </button>
                </div>

                <div className="relative h-[300px] lg:h-auto">
                  <ScanMascot paint={p.art} />
                </div>
              </div>
            )}
          </div>

          {/* CRT glass: faint scanlines and a vignette over the whole cabinet. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_2px,rgba(0,0,0,0.12)_2px,rgba(0,0,0,0.12)_3px)] shadow-[inset_0_0_120px_rgba(0,0,0,0.5)]"
          />
        </div>
      </div>
    </section>
  );
}
