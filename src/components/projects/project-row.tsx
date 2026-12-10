import Link from "next/link";
import { ViewTransition } from "react";
import type { Project } from "@/content/projects";
import { ArrowRight } from "@/components/ui/icons";

/** one entry in the project index: title and summary, then the proof */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <li className="border-b border-rule last:border-b-0">
      <Link
        href={`/projects/${project.slug}`}
        className="group -mx-3 grid gap-4 px-3 py-7 transition-colors hover:bg-bg-sunk md:grid-cols-[1fr_15rem_2rem] md:gap-8 md:py-8"
      >
        <span className="min-w-0">
          <ViewTransition name={`title-${project.slug}`} share="title-morph" default="none">
            <span className="block font-serif text-3xl leading-tight transition-colors group-hover:text-accent md:text-[2.6rem]">
              {project.title}
            </span>
          </ViewTransition>
          <span className="mt-2 block max-w-[54ch] text-pretty text-fg-soft">
            {project.summary}
          </span>
        </span>
        <span className="text-sm md:pt-2">
          <span className="font-serif text-lg text-accent italic">Proof</span>
          <span className="mt-1 block leading-snug text-fg-soft">{project.highlights[0]}</span>
          <span className="mt-2 block text-muted">
            {project.year}, {project.status.toLowerCase()}
          </span>
        </span>
        <ArrowRight className="hidden transition-transform duration-300 group-hover:translate-x-1 md:mt-3 md:block" />
      </Link>
    </li>
  );
}
