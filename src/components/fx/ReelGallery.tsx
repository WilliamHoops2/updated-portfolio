import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ReelProps {
  /** `wide` frames are landscape: broader, only as tall as their content, centred on the strip. */
  items: { key: string; node: ReactNode; label: string; onOpen: () => void; wide?: boolean }[];
  className?: string;
}

const FRAME_W = 240;
const WIDE_W = "min(520px, 85vw)";
const GAP = 28;

/**
 * A film reel curved around an invisible drum. It drifts on its own, drags with the pointer,
 * and frames lean away from the centre. Click a frame to open it.
 */
export function ReelGallery({ items, className }: ReelProps) {
  const box = useRef<HTMLDivElement | null>(null);
  const frames = useRef<(HTMLButtonElement | null)[]>([]);
  const state = useRef({ x: 0, v: 0, drag: false, moved: 0, last: 0, visible: false });

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const s = state.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const render = () => {
      const w = el.clientWidth;
      // Widths differ per frame, so each one starts where the ones before it end.
      const widths = frames.current.slice(0, items.length).map((f) => f?.offsetWidth ?? 0);
      const total = widths.reduce((sum, width) => sum + width + GAP, 0);
      const lead = Math.max(...widths) + GAP; // how far left a frame travels before wrapping
      let start = 0;
      frames.current.forEach((f, i) => {
        if (!f) return;
        const x = ((((start + s.x) % total) + total) % total) - lead;
        start += widths[i] + GAP;
        const off = (x + widths[i] / 2 - w / 2) / (w / 2); // -1 … 1 across the viewport
        f.style.transform = `translate3d(${x}px,0,${-Math.abs(off) * 160}px) rotateY(${off * -28}deg)`;
        f.style.opacity = String(Math.max(0.25, 1 - Math.abs(off) * 0.55));
      });
    };
    const tick = () => {
      raf = 0;
      if (!s.drag) {
        s.x += s.v - (reduce ? 0 : 0.55);
        s.v *= 0.93;
      }
      render();
      if (s.visible) raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([e]) => {
      s.visible = e.isIntersecting;
      if (s.visible && !raf) raf = requestAnimationFrame(tick);
    });
    io.observe(el);
    render();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, [items.length]);

  const down = (e: React.PointerEvent) => {
    const s = state.current;
    s.drag = true;
    s.moved = 0;
    s.last = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const move = (e: React.PointerEvent) => {
    const s = state.current;
    if (!s.drag) return;
    const dx = e.clientX - s.last;
    s.last = e.clientX;
    s.moved += Math.abs(dx);
    s.x += dx;
    s.v = dx;
  };
  const up = () => {
    state.current.drag = false;
  };

  return (
    <div
      ref={box}
      className={cn("relative h-[26rem] cursor-grab touch-pan-y overflow-hidden [perspective:1100px] active:cursor-grabbing", className)}
      onPointerDown={down}
      onPointerMove={move}
      onPointerUp={up}
      onPointerCancel={up}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") state.current.v -= 18;
        if (e.key === "ArrowLeft") state.current.v += 18;
      }}
    >
      {items.map((item, i) => (
        <button
          key={item.key}
          ref={(el) => {
            frames.current[i] = el;
          }}
          type="button"
          aria-label={`Open ${item.label}`}
          onClick={() => state.current.moved < 6 && item.onOpen()}
          style={{ width: item.wide ? WIDE_W : FRAME_W }}
          className={cn(
            "absolute left-0 rounded-2xl border border-cream/15 bg-ink-2 p-3 text-left will-change-transform",
            item.wide ? "inset-y-0 my-auto h-fit" : "top-0 h-full",
          )}
        >
          {item.node}
        </button>
      ))}
    </div>
  );
}
