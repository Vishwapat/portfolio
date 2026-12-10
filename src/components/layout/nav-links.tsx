"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeHref, headerNav } from "@/config/nav";
import { cn } from "@/lib/cn";

/** desktop navigation; current page is underlined in the accent */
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
                  active && "underline decoration-accent decoration-2 underline-offset-8",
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
