import ShinyText from "./rb/ShinyText";

/** The small label above a block in the project view, with a slow shine passing through it. */
export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="mb-5 flex items-center gap-2.5 text-xs font-semibold tracking-widest uppercase">
      <span className="size-2 rounded-full bg-signal" />
      <ShinyText text={children} color="#a39d93" shineColor="#f7f1e7" speed={3} delay={2} trigger="view" />
    </p>
  );
}
