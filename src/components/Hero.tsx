import { heroWords, profile } from "../data/content";
import { lazy, Suspense } from "react";
import { useClock } from "../hooks/useClock";
import { useMedia } from "../hooks/useMedia";
import { useBadge } from "../lib/badge";
import { AsciiWave } from "./fx/AsciiWave";
import { SignalType } from "./fx/SignalType";
import StarBorder from "./rb/StarBorder";

const Lanyard = lazy(() => import("./rb/Lanyard"));

export function Hero() {
  const time = useClock(profile.timezone);
  const badge = useBadge();
  const wide = useMedia("(min-width: 768px)"); // badge beside the text instead of below it
  const large = useMedia("(min-width: 1024px)");
  return (
    <section id="top" className="relative flex min-h-svh flex-col justify-end gap-8 overflow-hidden px-6 pt-[58svh] pb-12 md:px-12 lg:pt-28 dock:pl-28 lg:grid lg:grid-cols-[1fr_minmax(16rem,24rem)_1fr] lg:items-center lg:gap-10 lg:pb-16">
      <AsciiWave className="[mask-image:linear-gradient(to_bottom,#000_55%,transparent)] opacity-60" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(15,22,18,0.75),transparent_65%)]" />

      {/* Name: one line across the full width, in front of the lanyard */}
      <h1
        className="pointer-events-none absolute inset-x-0 z-20 top-[12svh] -translate-y-1/2 text-center font-display text-[8.5vw] md:text-[9.5vw] leading-none font-extrabold tracking-tight whitespace-nowrap text-cream lg:top-[15%]"
        aria-label={profile.display}
      >
        {profile.display}
      </h1>

      {/* Below lg the badge hangs in the top 58svh, clear of the text the section's top padding pushes under it. */}
      <div className="absolute inset-x-0 top-0 z-10 h-[58svh] lg:bottom-0 lg:h-auto">
        {badge && (
          <Suspense fallback={null}>
            <Lanyard frontImage={badge.front} backImage={badge.back} finish="holographic" anchor="center" size={large ? 0.5 : wide ? 0.4 : 0.65} strapColor="#4e6851" metal="silver" />
          </Suspense>
        )}
      </div>

      {/* Left: role. Right: about me. Text never blocks dragging the badge. */}
      <div className="pointer-events-none relative z-[5] [text-shadow:0_2px_14px_rgba(15,22,18,0.95)] lg:col-start-1 lg:row-start-1 lg:self-center">
        <p className="font-display text-[clamp(2.4rem,5.4vw,5.5rem)] leading-[0.95] font-extrabold text-cream">{profile.role}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-sm tracking-widest text-cream/60 uppercase">
          <span>{profile.location}</span>
          <span className="text-signal">{time}</span>
        </p>
        <p className="mt-4 font-display text-[clamp(1.3rem,2.4vw,2.2rem)] font-semibold text-cream">
          I make <SignalType words={heroWords} className="text-signal" />
        </p>
      </div>

      <div className="pointer-events-none relative [text-shadow:0_2px_14px_rgba(15,22,18,0.95)] lg:col-start-3 lg:row-start-1 lg:self-center [&_a]:pointer-events-auto">
        <p className="max-w-xl text-lg leading-relaxed text-cream/80 lg:text-[clamp(1.2rem,1.9vw,1.8rem)]">{profile.intro}</p>
        <div className="relative z-20 mt-6 flex flex-wrap items-center gap-3">
          <StarBorder as="a" href="#work" theme="dark" color="#b9f27c" radius={999} className="font-mono text-sm tracking-wider uppercase">
            See the projects
          </StarBorder>
          <a href="#contact" className="rounded-full border border-cream/25 px-6 py-3.5 font-mono text-sm tracking-wider text-cream uppercase transition hover:border-signal hover:text-signal">
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
