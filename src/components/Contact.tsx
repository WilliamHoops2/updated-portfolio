import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowDown02Icon, GithubIcon, Linkedin01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import { profile } from "../data/content";
import { GlassKeys } from "./fx/GlassKeys";
import StarBorder from "./rb/StarBorder";

const ICONS = { Email: Mail01Icon, GitHub: GithubIcon, LinkedIn: Linkedin01Icon };

export function Contact() {
  const links = [{ label: "Email", href: `mailto:${profile.email}` }, ...profile.socials];

  return (
    <section id="contact" className="relative flex min-h-screen items-center overflow-hidden px-6 py-28 md:pr-12 md:pl-12 dock:pl-28">
      <GlassKeys className="[mask-image:radial-gradient(ellipse_at_center,transparent_18%,#000_75%)]" />
      <div className="relative mx-auto w-full max-w-5xl text-center">
        <h2 className="font-display text-[clamp(3rem,11vw,9.5rem)] leading-[0.9] font-extrabold tracking-tight text-cream">
          Find me <span className="text-signal">here</span>
        </h2>
        <p className="mx-auto mt-6 max-w-md text-cream/70">Let's connect</p>
        <ul className="mt-12 flex justify-center gap-3 text-lg sm:gap-5 md:text-2xl">
          {links.map((l) => (
            <li key={l.label} className="flex flex-col items-center gap-4">
              <HugeiconsIcon icon={ArrowDown02Icon} size={28} strokeWidth={1.5} className="text-signal" aria-hidden="true" />
              <StarBorder as="a" href={l.href} aria-label={l.label} {...(l.label !== "Email" && { target: "_blank", rel: "noreferrer" })} theme="dark" color="#b9f27c" radius={999} className="tracking-wider uppercase">
                <HugeiconsIcon icon={ICONS[l.label as keyof typeof ICONS]} size="1.25em" />
                <span className="hidden sm:inline">{l.label}</span>
              </StarBorder>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
