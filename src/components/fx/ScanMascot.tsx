import { useEffect, useRef, useState } from "react";
import { useCanvasLoop } from "@/hooks/useCanvasLoop";
import { cn } from "@/lib/utils";

/** Fills a shape in white on a blank w × h canvas. ScanMascot redraws whatever it paints as scanlines. */
export type Silhouette = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

const GAP = 5;
const CREAM = "rgba(233,220,192,0.92)";
const SIGNAL = "rgba(185,242,124,0.55)";

interface Run {
  y: number;
  x0: number;
  x1: number;
  seed: number;
  /** Rightmost run on its row, so its speed line never cuts back through the shape. */
  edge: boolean;
}

/**
 * A shape drawn in horizontal lines, like a picture on an old TV: it shimmers, bends where the pointer
 * crosses it, trails speed lines, and flies back together whenever the shape changes.
 */
export function ScanMascot({ paint, className }: { paint: Silhouette; className?: string }) {
  const runs = useRef<Run[]>([]);
  const box = useRef({ x0: 0, y0: 0, x1: 1, y1: 1 });
  // Glyph shapes come from fonts, so sample again once the web fonts have arrived.
  const [fonts, setFonts] = useState(false);
  useEffect(() => {
    document.fonts?.ready.then(() => setFonts(true));
  }, []);
  const reduce = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ref = useCanvasLoop({
    deps: [paint, fonts],
    setup: (w, h) => {
      const W = Math.max(1, Math.round(w));
      const H = Math.max(1, Math.round(h));
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const c = off.getContext("2d", { willReadFrequently: true });
      if (!c) return;
      c.fillStyle = c.strokeStyle = "#fff";
      paint(c, W, H);
      const alpha = c.getImageData(0, 0, W, H).data;

      const out: Run[] = [];
      const b = { x0: W, y0: H, x1: 0, y1: 0 };
      for (let y = GAP; y < H; y += GAP) {
        const before = out.length;
        let start = -1;
        for (let x = 0; x <= W; x++) {
          const on = x < W && alpha[(y * W + x) * 4 + 3] > 110;
          if (on && start < 0) start = x;
          if (!on && start >= 0) {
            if (x - start > 1) out.push({ y, x0: start, x1: x, seed: Math.random(), edge: false });
            start = -1;
          }
        }
        if (out.length > before) {
          out[out.length - 1].edge = true;
          b.x0 = Math.min(b.x0, out[before].x0);
          b.x1 = Math.max(b.x1, out[out.length - 1].x1);
          b.y0 = Math.min(b.y0, y);
          b.y1 = y;
        }
      }
      runs.current = out;
      box.current = b;
    },
    frame: (ctx, w, h, t, p) => {
      const settle = reduce ? 1 : 1 - (1 - Math.min(1, t / 0.8)) ** 3;
      const near = p.on && p.x > -80 && p.x < w + 80 && p.y > -80 && p.y < h + 80;
      const b = box.current;
      const bw = Math.max(1, b.x1 - b.x0);
      const bh = Math.max(1, b.y1 - b.y0);

      ctx.fillStyle = CREAM;
      for (const r of runs.current) {
        const scatter = (1 - settle) * (r.seed - 0.5) * w * 1.2;
        const dy = r.y - p.y;
        const bend = near ? Math.exp(-(dy * dy) / 1800) * 22 * Math.sin(t * 9 + r.y * 0.3) : 0;
        // Light from the top left: thin lines there, heavier ones toward the bottom right, breathing slowly.
        const shade = ((r.x0 + r.x1) / 2 - b.x0) / bw / 2 + (r.y - b.y0) / bh / 2;
        const th = 0.9 + shade * 1.9 + 0.5 * Math.sin(r.y * 0.045 - t * 2.2);
        ctx.fillRect(r.x0 + scatter + bend, r.y - th / 2, r.x1 - r.x0, th);
      }

      // A shadow on the floor, three short lines under the shape.
      for (let i = 0; i < 3; i++) {
        const len = bw * (0.7 - i * 0.2) * (1 + 0.04 * Math.sin(t * 1.6));
        ctx.globalAlpha = (0.35 - i * 0.1) * settle;
        ctx.fillRect((b.x0 + b.x1) / 2 - len / 2, b.y1 + GAP * (i + 2), len, 1.5);
      }

      ctx.fillStyle = SIGNAL;
      for (const r of runs.current) {
        if (!r.edge || r.seed < 0.8) continue;
        const len = (0.5 + 0.5 * Math.sin(t * 1.4 + r.seed * 40)) * (w - r.x1) * 0.7;
        ctx.globalAlpha = settle;
        ctx.fillRect(r.x1 + 10, r.y - 0.5, len, 1);
      }
      ctx.globalAlpha = 1;
    },
  });

  return <canvas ref={ref} aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)} />;
}
