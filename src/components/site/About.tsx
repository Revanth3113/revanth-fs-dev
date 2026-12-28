import { GraduationCap } from "lucide-react";

import { about, profile } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Section, cardClass } from "./Section";

const facts = [
  { term: "Role", detail: "Full Stack Engineer, The Institutes" },
  { term: "Experience", detail: "8+ years" },
  { term: "Location", detail: profile.location },
  { term: "Focus", detail: about.focus.join(", ") },
] as const;

export function About() {
  return (
    <Section id="about" eyebrow="01 / About Me" title="About Me">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            {about.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <dl className="mt-9 divide-y divide-border border-y text-sm">
            {facts.map((fact) => (
              <div key={fact.term} className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3.5">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {fact.term}
                </dt>
                <dd>{fact.detail}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <h3 className="flex items-center gap-2.5 text-lg font-semibold">
            <GraduationCap aria-hidden="true" className="size-5 text-primary" />
            Education
          </h3>
          <ul className="mt-5 grid gap-4">
            {about.education.map((item) => (
              <li key={item.degree} className={cardClass}>
                <p className="font-mono text-xs text-muted-foreground">{item.years}</p>
                <p className="mt-2 font-semibold leading-snug">{item.degree}</p>
                <p className="mt-1 text-sm text-muted-foreground">{item.school}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
