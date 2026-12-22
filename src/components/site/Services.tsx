import {
  Accessibility,
  AppWindow,
  ArrowRight,
  PenTool,
  RefreshCw,
  Webhook,
  type LucideIcon,
} from "lucide-react";

import { services } from "@/lib/content";
import { Reveal } from "./Reveal";
import { Section, cardClass } from "./Section";

const icons: Record<(typeof services)[number]["id"], LucideIcon> = {
  web: AppWindow,
  design: PenTool,
  migration: RefreshCw,
  api: Webhook,
  a11y: Accessibility,
};

export function Services() {
  return (
    <Section id="services" eyebrow="05 / Services" title="Services">
      <Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = icons[service.id];
            return (
              <li key={service.id} className={cardClass}>
                <span className="grid size-11 place-items-center rounded-lg border border-primary/40 text-primary">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <h3 className="mt-5 text-base font-semibold">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
              </li>
            );
          })}
          <li className="flex flex-col justify-between rounded-xl border border-dashed p-6">
            <p className="text-base font-semibold">Have a project in mind?</p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
            >
              Get in touch
              <ArrowRight aria-hidden="true" className="size-4" />
            </a>
          </li>
        </ul>
      </Reveal>
    </Section>
  );
}
