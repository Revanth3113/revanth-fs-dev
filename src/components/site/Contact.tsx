import { FileText, Github, Linkedin, Mail, MapPin, type LucideIcon } from "lucide-react";

import { profile } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

type Detail = {
  label: string;
  value: string;
  icon: LucideIcon;
  href?: string;
  external?: boolean;
  download?: string;
};

const details: Detail[] = [
  { label: "Email", value: profile.email, icon: Mail, href: `mailto:${profile.email}` },
  {
    label: "LinkedIn",
    value: profile.linkedin.label,
    icon: Linkedin,
    href: profile.linkedin.href,
    external: true,
  },
  {
    label: "GitHub",
    value: profile.github.label,
    icon: Github,
    href: profile.github.href,
    external: true,
  },
  { label: "Location", value: profile.location, icon: MapPin },
  profile.resumeHref
    ? {
        label: "Resume",
        value: "Download resume (PDF)",
        icon: FileText,
        href: profile.resumeHref,
        download: profile.resumeFilename,
      }
    : { label: "Resume", value: "PDF coming soon", icon: FileText },
];

export function Contact() {
  return (
    <Section
      id="contact"
      eyebrow="06 / Contact"
      title="Contact"
      intro="Hiring, or have a project to discuss? Send a message or reach me directly."
    >
      <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <Reveal>
          <ul className="divide-y divide-border border-y">
            {details.map(({ label, value, icon: Icon, href, external, download }) => (
              <li key={label} className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 py-4">
                <span className="grid size-10 place-items-center rounded-lg border text-primary">
                  <Icon aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {label}
                  </p>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      {...(download ? { download } : {})}
                      className="mt-0.5 block break-words text-sm font-medium underline-offset-4 hover:text-primary hover:underline"
                    >
                      {value}
                    </a>
                  ) : (
                    <p className="mt-0.5 text-sm font-medium">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
