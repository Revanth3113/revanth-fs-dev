import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { experience } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="02 / Experience"
      title="Experience"
      intro="Newest first. Select a role to see what I worked on."
    >
      <Reveal>
        <Accordion
          type="multiple"
          defaultValue={["the-institutes"]}
          className="relative ml-1.5 border-l border-border pl-7 sm:pl-9"
        >
          {experience.map((entry) => (
            <AccordionItem
              key={entry.id}
              value={entry.id}
              className="relative mb-4 rounded-xl border bg-card px-5 transition-colors last:mb-0 hover:border-primary/60 data-[state=open]:border-primary/60"
            >
              <span
                aria-hidden="true"
                className="absolute top-7 -left-[calc(1.75rem+5px)] size-[9px] rounded-full bg-primary ring-4 ring-background sm:-left-[calc(2.25rem+5px)]"
              />
              <AccordionTrigger className="gap-4 py-5 hover:no-underline">
                <span className="grid min-w-0 flex-1 gap-1.5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6">
                  <span className="min-w-0">
                    <span className="block text-base font-semibold">{entry.role}</span>
                    <span className="mt-0.5 block text-sm font-normal text-primary">
                      {entry.company}
                    </span>
                  </span>
                  <span className="font-mono text-xs font-normal text-muted-foreground">
                    {entry.period}
                  </span>
                </span>
              </AccordionTrigger>
              <AccordionContent className="pb-5">
                <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies and focus">
                  {entry.tags.map((tag) => (
                    <li key={tag} className="tech-tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}
