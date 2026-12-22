import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/content";
import { ResumeButton } from "./ResumeButton";

const photoFrame = "aspect-[4/5] w-64 rounded-2xl border sm:w-72 lg:w-80";

function ProfilePhoto() {
  if (profile.photoUrl) {
    return (
      <img
        src={profile.photoUrl}
        alt={`Portrait of ${profile.name}`}
        width={640}
        height={800}
        fetchPriority="high"
        decoding="async"
        className={`${photoFrame} object-cover`}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`Profile photo of ${profile.name}, coming soon`}
      className={`${photoFrame} relative grid place-items-center overflow-hidden bg-card bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--primary)_16%,transparent),transparent_62%)]`}
    >
      <span className="font-mono text-6xl font-medium tracking-widest text-primary">RM</span>
      <span className="absolute bottom-5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
        Photo coming soon
      </span>
    </div>
  );
}

const socials = [
  { label: "GitHub profile", href: profile.github.href, icon: Github, external: true },
  { label: "LinkedIn profile", href: profile.linkedin.href, icon: Linkedin, external: true },
  { label: `Email ${profile.email}`, href: `mailto:${profile.email}`, icon: Mail, external: false },
] as const;

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="home-title"
      className="mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 md:pt-20 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16 lg:pb-28"
    >
      <div className="flex items-stretch gap-5 justify-self-center lg:justify-self-start">
        <div aria-hidden="true" className="hidden flex-col items-center justify-between sm:flex">
          <span className="h-14 w-px bg-border" />
          <span className="rotate-180 font-mono text-xs uppercase tracking-[0.35em] text-muted-foreground [writing-mode:vertical-rl]">
            Full Stack <span className="font-semibold text-foreground">Engineer</span>
          </span>
          <span className="h-14 w-px bg-border" />
        </div>
        <ProfilePhoto />
      </div>

      <div className="min-w-0">
        <p className="font-mono text-sm text-primary">{profile.title}</p>
        <h1 id="home-title" className="mt-4">
          <span className="block text-xl font-light uppercase tracking-[0.32em] text-muted-foreground sm:text-2xl">
            {profile.firstNames}
          </span>{" "}
          <span className="block text-6xl font-extrabold leading-none tracking-tight sm:text-7xl lg:text-8xl">
            {profile.lastName}
          </span>
        </h1>
        <p className="mt-7 max-w-xl text-lg leading-relaxed sm:text-xl">{profile.headline}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild>
            <a href="#projects">
              View Projects
              <ArrowRight aria-hidden="true" />
            </a>
          </Button>
          <ResumeButton />
          <Button asChild variant="ghost">
            <a href="#contact">Contact Me</a>
          </Button>
        </div>

        <ul className="mt-9 flex gap-2">
          {socials.map(({ label, href, icon: Icon, external }) => (
            <li key={label}>
              <a
                href={href}
                aria-label={label}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="grid size-11 place-items-center rounded-lg border text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                <Icon aria-hidden="true" className="size-5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
