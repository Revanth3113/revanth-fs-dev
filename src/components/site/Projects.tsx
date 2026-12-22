import { CircleCheck } from "lucide-react";

import { projects } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Section, cardClass } from "./Section";

const termClass = "font-mono text-xs uppercase tracking-wider text-muted-foreground";

export function Projects() {
  return (
    <Section id="projects" eyebrow="04 / Projects" title="Projects" intro="Two case studies.">
      <Reveal>
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.id} className={`${cardClass} sm:p-8`}>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                {project.client}
              </p>
              <h3 className="mt-2 text-xl font-semibold leading-snug">{project.title}</h3>
              <dl className="mt-7 space-y-6 text-sm">
                <div>
                  <dt className={termClass}>Problem</dt>
                  <dd className="mt-2 leading-relaxed">{project.problem}</dd>
                </div>
                <div>
                  <dt className={termClass}>Approach</dt>
                  <dd className="mt-2 leading-relaxed">{project.approach}</dd>
                </div>
                <div>
                  <dt className={termClass}>Technology</dt>
                  <dd className="mt-2.5">
                    <ul className="flex flex-wrap gap-2">
                      {project.technology.map((tech) => (
                        <li key={tech} className="tech-tag">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt className={termClass}>Outcome</dt>
                  <dd className="mt-2.5">
                    <ul className="space-y-2">
                      {project.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5 font-medium">
                          <CircleCheck
                            aria-hidden="true"
                            className="mt-0.5 size-4 shrink-0 text-primary"
                          />
                          {outcome}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
