"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { activeHref, nav } from "@/config/nav";
import { cn } from "@/lib/cn";

/** thumb reach navigation for phones, padded for the iphone home indicator */
export function MobileTabBar() {
  const current = activeHref(nav, usePathname());

  return (
    <nav
      aria-label="Primary mobile"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-bg pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <ul className="grid h-(--tab-bar-h) grid-cols-5">
        {nav.map((item) => {
          const active = current === item.href;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-full flex-col items-center justify-center gap-1.5 text-[0.78rem] font-medium tracking-tight transition-colors",
                  active ? "text-fg" : "text-muted active:text-fg",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-1.5 transition-colors",
                    active ? "bg-accent" : "bg-transparent",
                  )}
                />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
