import Link from "next/link";
import { headerNav } from "@/config/nav";
import { site } from "@/config/site";
import { profile } from "@/content/profile";

/** colophon: who made it, where it lives, and how it was made */
export function SiteFooter() {
  return (
    <footer className="gutter mx-auto mt-auto w-full max-w-7xl pt-24 pb-[calc(var(--tab-bar-h)+env(safe-area-inset-bottom)+2rem)] md:pb-12">
      <div className="grid gap-8 border-t border-rule-strong pt-10 md:grid-cols-12 md:gap-10">
        <p className="font-serif text-xl text-muted italic md:col-span-3">Colophon</p>
        <div className="md:col-span-9">
          <p className="max-w-[48ch] font-serif text-3xl leading-tight text-balance">
            {site.name} is a {profile.role.toLowerCase()} in {profile.location}.
          </p>
          <div className="mt-8 flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
            <ul className="flex flex-wrap gap-x-5">
              {headerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-draw inline-flex min-h-11 items-center text-muted hover:text-fg"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={site.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw inline-flex min-h-11 items-center text-muted hover:text-fg"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={site.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-draw inline-flex min-h-11 items-center text-muted hover:text-fg"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
            <p className="text-muted">
              Designed, written and tested in the open.{" "}
              <a
                className="link-draw text-fg"
                href={site.links.repo}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source on GitHub
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
