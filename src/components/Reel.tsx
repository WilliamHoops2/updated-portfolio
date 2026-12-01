import { projects } from "../data/content";
import { kindOf } from "../data/order";
import { ReelGallery } from "./fx/ReelGallery";
import { ScreenArt } from "./ScreenArt";

const frames = projects.flatMap((p) => p.gallery.slice(0, 2).map((g, i) => ({ p, g, i })));

/** Every screen from every project on one curved, draggable strip. */
export function Reel({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <section id="reel" className="overflow-hidden py-14 md:py-16">
      <div className="mx-auto mb-10 max-w-7xl px-6 md:pr-12 md:pl-12 dock:pl-28">
        <h2 className="font-display text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95] font-extrabold tracking-tight text-cream">
          A few frames. <span className="text-signal">Drag to spin.</span>
        </h2>
      </div>
      <ReelGallery
        items={frames.map(({ p, g, i }) => ({
          key: `${p.id}-${i}`,
          label: p.title,
          onOpen: () => onOpen(p.id),
          wide: kindOf(p) === "game",
          node: (
            // Game cards take their height from the picture: Safari collapses it to 0 with h-full or flex shrinking.
            <div className={`flex flex-col ${kindOf(p) === "game" ? "" : "h-full"}`}>
              <div className={`overflow-hidden rounded-xl ${kindOf(p) === "game" ? "shrink-0" : "min-h-0 flex-1"}`}>
                {g.src ? (
                  <img src={g.src} alt={g.caption} className={kindOf(p) === "game" ? "h-auto w-full" : "h-full w-full object-cover object-top"} draggable={false} />
                ) : (
                  <ScreenArt variant={g.variant} c1={p.colors[0]} c2={p.colors[1]} title={p.title} />
                )}
              </div>
              <p className="mt-3 flex items-baseline justify-between gap-2 font-mono text-[11px] tracking-wider text-cream/70 uppercase">
                <span className="truncate">{p.title}</span>
                <span className="shrink-0 text-signal">{String(i + 1).padStart(2, "0")}</span>
              </p>
            </div>
          ),
        }))}
      />
    </section>
  );
}
