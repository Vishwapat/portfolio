import Link from "next/link";
import { NavLinks } from "./nav-links";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-bg pt-[env(safe-area-inset-top)]">
      <nav
        aria-label="Primary"
        className="gutter mx-auto flex h-14 max-w-7xl items-center justify-between gap-4"
      >
        <Link href="/" className="group flex min-h-11 items-center gap-2">
          <span className="font-serif text-2xl leading-none italic">Vishwa Patel</span>
          <span
            aria-hidden
            className="size-1.5 translate-y-1 bg-accent transition-transform group-hover:scale-150"
          />
        </Link>
        <div className="flex items-center gap-1">
          <NavLinks />
          <Link
            href="/resume"
            className="flex min-h-11 items-center px-3 text-sm text-muted hover:text-fg md:hidden"
          >
            Resume
          </Link>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
