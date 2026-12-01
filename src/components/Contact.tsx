import { HugeiconsIcon } from "@hugeicons/react";
import { GithubIcon, Linkedin01Icon, Mail01Icon } from "@hugeicons/core-free-icons";
import { profile } from "../data/content";
import { Eyebrow } from "./Eyebrow";
import { GlassKeys } from "./fx/GlassKeys";
import { SignalType } from "./fx/SignalType";
import StarBorder from "./rb/StarBorder";

const SAY_HI = ["Say hi.", "Let's talk.", "Build it."];

const ICONS = { Email: Mail01Icon, GitHub: GithubIcon, LinkedIn: Linkedin01Icon };

export function Contact() {
  const links = [{ label: "Email", href: `mailto:${profile.email}` }, ...profile.socials];

  return (
    <section id="contact" className="relative flex min-h-screen items-center overflow-hidden px-6 py-28 md:pr-12 md:pl-12 dock:pl-28">
      <GlassKeys className="[mask-image:radial-gradient(ellipse_at_center,transparent_18%,#000_75%)]" />
      <div className="relative mx-auto w-full max-w-5xl text-center">
        <div className="flex justify-center">
          <Eyebrow>07 / Contact</Eyebrow>
        </div>
        <h2 className="font-display text-[clamp(3rem,11vw,9.5rem)] leading-[0.9] font-extrabold tracking-tight text-cream">
          Got a project?
          <br />
          <SignalType words={SAY_HI} className="text-signal" />
        </h2>
        <p className="mx-auto mt-6 max-w-md text-cream/70">I'm taking on new work. Write me anytime.</p>
        <ul className="mt-8 flex justify-center gap-4">
          {links.map((l) => (
            <li key={l.label}>
              <StarBorder as="a" href={l.href} aria-label={l.label} {...(l.label !== "Email" && { target: "_blank", rel: "noreferrer" })} theme="dark" color="#b9f27c" radius={999}>
                <HugeiconsIcon icon={ICONS[l.label as keyof typeof ICONS]} size={24} />
              </StarBorder>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
