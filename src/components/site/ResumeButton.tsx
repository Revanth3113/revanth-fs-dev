import { Download } from "lucide-react";

import { Button } from "@/components/ui/button";
import { profile } from "@/lib/content";

/** "Download Resume": a same-origin PDF link, or an unavailable button until the file exists. */
export function ResumeButton({ variant = "outline" }: { variant?: "outline" | "default" }) {
  if (!profile.resumeHref) {
    return (
      <Button type="button" variant={variant} disabled>
        <Download aria-hidden="true" />
        Download Resume (coming soon)
      </Button>
    );
  }

  return (
    <Button asChild variant={variant}>
      <a href={profile.resumeHref} download={profile.resumeFilename}>
        <Download aria-hidden="true" />
        Download Resume
      </a>
    </Button>
  );
}
