import Link from "next/link";
import type { Route } from "next";
import type { ReactNode } from "react";
import { ArrowUpRight } from "./icons";

/** quiet inline link with a drawn underline and a small arrow */
export function TextLink({ href, children }: { href: Route; children: ReactNode }) {
  return (
    <Link href={href} className="group inline-flex min-h-11 items-center gap-2 text-sm font-medium">
      <span className="link-draw">{children}</span>
      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
