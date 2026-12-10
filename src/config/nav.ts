import type { Route } from "next";

export interface NavItem {
  href: Route;
  label: string;
}

/** phone tab bar */
export const nav: readonly NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

/** desktop header, in reading order */
export const headerNav: readonly NavItem[] = [
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/contact", label: "Contact" },
];

/** resolves the active item for a pathname; nested routes match their section */
export function activeHref(items: readonly NavItem[], pathname: string): Route | undefined {
  if (pathname === "/") return items.find((item) => item.href === "/")?.href;
  return items.find((item) => item.href !== "/" && pathname.startsWith(item.href))?.href;
}
