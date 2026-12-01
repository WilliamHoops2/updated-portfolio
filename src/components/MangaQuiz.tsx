import { useId, useRef, useState } from "react";
import type { ReactNode } from "react";

const PAPER = "#e9dcc0";
const INK = "#0f1612";

/** Clue one: a red basketball tank top, SHOHOKU arched over the 10. */
function Jersey() {
  const id = `j${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const clip = `${id}c`;
  const arc = `${id}a`;
  const body = "M72 12H86Q100 44 114 12H128Q131 50 150 58L153 140Q100 147 47 140L50 58Q69 50 72 12Z";
  const trim = "M86 12Q100 44 114 12M128 12Q131 50 150 58M72 12Q69 50 50 58";
  return (
    <svg viewBox="0 0 200 150" className="absolute inset-0 size-full" role="img" aria-label="Clue: a red basketball jersey, Shohoku number 10">
      <defs>
        <clipPath id={clip}>
          <path d={body} />
        </clipPath>
        <path id={arc} d="M56 76Q100 54 144 76" />
      </defs>
      <g transform="rotate(-4 100 80)">
        <path d={body} fill={INK} fillOpacity="0.35" transform="translate(4 5)" />
        <path d={body} fill="#c8322b" />
        {/* Trim round the neck and arms: drawn on the edge, clipped so only the inside half shows. */}
        <g clipPath={`url(#${clip})`} fill="none">
          <path d={trim} stroke={INK} strokeWidth="10" />
          <path d={trim} stroke={PAPER} strokeWidth="7" />
        </g>
        <path d="M70 80Q78 110 72 136M132 84Q125 110 130 136" fill="none" stroke={INK} strokeOpacity="0.25" strokeWidth="1.5" />
        <g fontWeight="800" fontFamily="'Bricolage Grotesque', Inter, sans-serif" fill={INK} stroke={PAPER} paintOrder="stroke">
          <text fontSize="16" letterSpacing="0.5" strokeWidth="2.5" textAnchor="middle">
            <textPath href={`#${arc}`} startOffset="50%">
              SHOHOKU
            </textPath>
          </text>
          <text x="100" y="124" textAnchor="middle" fontSize="42" strokeWidth="3">
            10
          </text>
        </g>
        <path d={body} fill="none" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** Clue two: the Crimson Behelit, a red egg with a face whose features are all in the wrong places. */
function Behelit() {
  const rays = Array.from({ length: 28 }, (_, i) => {
    const a = (i / 28) * Math.PI * 2;
    const [r1, r2] = [62, i % 2 ? 68 : 76];
    return `M${100 + Math.cos(a) * r1} ${80 + Math.sin(a) * r1}L${100 + Math.cos(a) * r2} ${80 + Math.sin(a) * r2}`;
  }).join("");
  const egg = "M100 24C125 24 140 64 140 92C140 118 123 134 100 134C77 134 60 118 60 92C60 64 75 24 100 24Z";
  // A closed eye drawn at the origin (socket, lid seam, lashes), placed twice at odd angles.
  const eye = "M-11 0Q0 -8 11 0M-10 1Q0 6 10 1M-5 4l-1 3M0 5v3M5 4l1 3";
  return (
    <svg viewBox="0 0 200 150" className="absolute inset-0 size-full" role="img" aria-label="Clue: a crimson egg with a human face, its eyes, nose and mouth scattered out of place">
      <path d={rays} stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
      <g transform="rotate(-6 100 132)">
        <path d={egg} fill="#a8282a" />
        <path d="M100 24C125 24 140 64 140 92C140 118 123 134 100 134C116 126 127 110 127 90C127 62 116 34 100 24Z" fill={INK} fillOpacity="0.3" />
        <ellipse cx="80" cy="50" rx="4" ry="10" transform="rotate(24 80 50)" fill={PAPER} fillOpacity="0.55" />
        <g fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d={eye} transform="translate(84 58) rotate(-24)" />
          <path d={eye} transform="translate(119 99) rotate(38)" />
          <path d="M0 -10Q-2 2 -6 6Q-4 10 0 8Q4 10 6 6" transform="translate(104 76) rotate(75)" />
          <g transform="translate(80 104) rotate(-62)">
            <path d="M-11 0Q-4 -6 0 -3Q4 -6 11 0Q0 8 -11 0Z" fill={INK} fillOpacity="0.25" />
            <path d="M-11 0Q0 2 11 0" />
          </g>
        </g>
        <path d={egg} fill="none" stroke={INK} strokeWidth="2.5" />
      </g>
      <path d="M0 132Q50 124 100 131T200 128V150H0Z" fill={INK} />
    </svg>
  );
}

interface Round {
  art: ReactNode;
  /** The panel's paper: a tint, and speed lines behind the action shots. */
  paper: string;
  speed?: boolean;
  answer: string;
  options: string[];
  /** Shown in the caption once you've answered. */
  reveal: string;
}

const ROUNDS: Round[] = [
  {
    art: <Jersey />,
    paper: "bg-pine-lift",
    speed: true,
    answer: "Slam Dunk",
    options: ["Haikyu!!", "Slam Dunk", "Kuroko's Basketball", "Blue Lock"],
    reveal: "Hanamichi Sakuragi · Shohoku #10",
  },
  {
    art: <Behelit />,
    paper: "bg-[#e9dcc0]",
    answer: "Berserk",
    options: ["Vagabond", "Claymore", "Vinland Saga", "Berserk"],
    reveal: "The Crimson Behelit · Egg of the King",
  },
];

const VERDICT = ["Time to start reading.", "Not bad. One more volume.", "A true fan."];

/** Which manga is this from? One clue per round, four answers, a score at the end. */
export function MangaQuiz() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  // The buttons under focus come and go between screens, so hand focus to the next one.
  const focusSoon = (selector: string) => requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(selector)?.focus());

  const q = ROUNDS[round];
  const answered = picked !== null;

  const pick = (option: string) => {
    if (answered) return;
    setPicked(option);
    if (option === q.answer) setScore((s) => s + 1);
    focusSoon("[data-next]");
  };
  const next = () => {
    setRound((r) => r + 1);
    setPicked(null);
    focusSoon("[data-option], [data-again]");
  };
  const again = () => {
    setRound(0);
    setPicked(null);
    setScore(0);
    focusSoon("[data-option]");
  };

  const button = "bg-signal px-4 py-2.5 font-pixel text-xs text-ink uppercase shadow-[3px_3px_0_0_#e9dcc0] transition-[translate,box-shadow] duration-100 hover:translate-x-px hover:translate-y-px hover:shadow-[2px_2px_0_0_#e9dcc0] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none";

  if (!q) {
    return (
      <div ref={root} className="grid justify-items-center gap-4 py-10 text-center">
        <p className="font-mono text-[11px] tracking-wider text-cream/60 uppercase">Final score</p>
        <p className="font-pixel text-6xl text-signal [text-shadow:4px_4px_0_#4e6851]">
          {score}/{ROUNDS.length}
        </p>
        <p className="font-mono text-sm text-cream/80">{VERDICT[Math.round((score / ROUNDS.length) * (VERDICT.length - 1))]}</p>
        <button type="button" data-again onClick={again} className={`mt-2 ${button}`}>
          ↺ Play again
        </button>
      </div>
    );
  }

  return (
    <div ref={root} className="grid gap-4">
      <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-wider text-cream/60 uppercase">
        <span>
          Round {round + 1}/{ROUNDS.length} · Which manga is this from?
        </span>
        <span>Score {score}</span>
      </div>

      {/* The clue, drawn as a manga panel: paper, ink border, dot screentone. */}
      <div className={`relative aspect-[4/3] overflow-hidden border-[3px] border-ink shadow-[6px_6px_0_0_#b9f27c] ${q.paper}`}>
        {q.speed && (
          <div aria-hidden="true" className="absolute -inset-1/2 bg-[repeating-conic-gradient(rgba(15,22,18,0.16)_0_2deg,transparent_2deg_6deg)] motion-safe:animate-orbit" />
        )}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(15,22,18,0.28)_1.2px,transparent_1.7px)] bg-[length:7px_7px]" />
        {q.art}
        {answered ? (
          <div className="absolute bottom-0 left-0 border-t-[3px] border-r-[3px] border-ink bg-[#e9dcc0] px-3 py-2 text-ink motion-safe:animate-pop">
            <p className="font-mono text-[10px] tracking-wider text-pine uppercase">{q.reveal}</p>
            <p className="font-pixel text-base md:text-lg">{q.answer}</p>
          </div>
        ) : (
          <span className="absolute top-3 left-3 bg-ink px-2 py-1 font-pixel text-xs text-signal">?</span>
        )}
      </div>

      <div className="grid grid-cols-2 gap-2">
        {q.options.map((option) => {
          const state = !answered ? "idle" : option === q.answer ? "right" : option === picked ? "wrong" : "out";
          return (
            <button
              key={option}
              type="button"
              data-option
              aria-disabled={answered}
              onClick={() => pick(option)}
              className={`border-2 px-3 py-2.5 text-left font-mono text-sm transition ${
                {
                  idle: "border-cream/20 text-cream hover:border-signal hover:text-signal",
                  right: "border-signal bg-signal text-ink",
                  wrong: "border-[#ef4444] text-[#ef4444] line-through",
                  out: "border-cream/10 text-cream/35",
                }[state]
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>

      <div className="flex min-h-10 items-center justify-between gap-3">
        <p aria-live="polite" className="font-mono text-sm text-cream/80">
          {answered && (picked === q.answer ? `Correct! It's ${q.answer}.` : `Not quite. It's ${q.answer}.`)}
        </p>
        {answered && (
          <button type="button" data-next onClick={next} className={button}>
            {round + 1 < ROUNDS.length ? "Next ▶" : "Score ▶"}
          </button>
        )}
      </div>
    </div>
  );
}
