import Link from "next/link";
import { site } from "@/config/site";
import { GitHub, LinkedIn } from "@/components/ui/icons";

/** footer: source link and social icons */
export function SiteFooter() {
  return (
    <footer className="gutter mx-auto mt-auto w-full max-w-7xl pt-16 pb-[calc(var(--tab-bar-h)+env(safe-area-inset-bottom)+2rem)] md:pb-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule-strong pt-6 text-sm text-muted">
        <p>
          Built with Next.js, set in Instrument Serif and Geist.{" "}
          <Link className="link-draw text-fg" href={site.links.repo}>
            Read the source
          </Link>
          .
        </p>
        <div className="flex items-center gap-1">
          <a
            href={site.links.github}
            aria-label="GitHub"
            className="inline-flex size-11 items-center justify-center hover:text-fg"
          >
            <GitHub />
          </a>
          <a
            href={site.links.linkedin}
            aria-label="LinkedIn"
            className="inline-flex size-11 items-center justify-center hover:text-fg"
          >
            <LinkedIn />
          </a>
        </div>
      </div>
    </footer>
  );
}
