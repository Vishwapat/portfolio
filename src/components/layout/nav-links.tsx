"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeHref, headerNav } from "@/config/nav";
import { cn } from "@/lib/cn";

/** desktop navigation; the current page carries a highlighter stroke */
export function NavLinks() {
  const current = activeHref(headerNav, usePathname());

  return (
    <ul className="hidden items-center gap-1 md:flex">
      {headerNav.map((item) => {
        const active = current === item.href;
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex min-h-11 items-center px-3 text-sm transition-colors",
                active ? "text-fg" : "text-muted hover:text-fg",
              )}
            >
              <span
                className={cn(
                  "px-0.5",
                  active && "bg-[linear-gradient(transparent_55%,var(--highlight)_55%)]",
                )}
              >
                {item.label}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
