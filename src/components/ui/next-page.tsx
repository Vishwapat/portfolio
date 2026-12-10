import Link from "next/link";
import type { Route } from "next";
import { ArrowRight } from "./icons";

interface NextPageProps {
  href: Route;
  label: string;
  note: string;
}

/** end of page: a turn the page link, so every page has one clear next step */
export function NextPage({ href, label, note }: NextPageProps) {
  return (
    <Link
      href={href}
      className="group mt-24 grid gap-2 border-t border-rule-strong py-10 md:mt-32 md:grid-cols-12 md:gap-10 md:py-14"
    >
      <span className="font-serif text-xl text-muted italic md:col-span-3">Turn the page</span>
      <span className="md:col-span-9">
        <span className="text-sm text-muted">{note}</span>
        <span className="mt-1 flex items-center justify-between gap-6 font-serif text-title transition-colors group-hover:text-accent">
          {label}
          <ArrowRight className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2 md:size-12" />
        </span>
      </span>
    </Link>
  );
}
