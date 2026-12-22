import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Experience } from "@/components/site/Experience";
import { Hero } from "@/components/site/Hero";
import { Projects } from "@/components/site/Projects";
import { Services } from "@/components/site/Services";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Skills } from "@/components/site/Skills";
import { about, profile } from "@/lib/content";

const title = "Revanth Reddy Mandala — Full Stack Engineer (React, Node.js)";
const description =
  "Full Stack Engineer with 8+ years of experience building fast, accessible React and Node.js web applications and modernizing legacy systems. Based in Newark, DE.";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: profile.headline,
  worksFor: { "@type": "Organization", name: "The Institutes" },
  address: { "@type": "PostalAddress", addressLocality: "Newark", addressRegion: "DE" },
  alumniOf: about.education.map((item) => ({
    "@type": "CollegeOrUniversity",
    name: item.school,
  })),
  sameAs: [profile.linkedin.href, profile.github.href],
};

// No og:image here: hosting supplies the share preview until a real photo URL exists.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
