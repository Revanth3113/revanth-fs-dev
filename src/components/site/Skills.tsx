import { skills } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Section, cardClass } from "./Section";

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 / Skills" title="Skills">
      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group) => (
            <li key={group.group} className={cardClass}>
              <h3 className="text-base font-semibold">{group.group}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="tech-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
