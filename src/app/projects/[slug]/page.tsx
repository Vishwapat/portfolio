import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ViewTransition } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@/components/ui/icons";
import { MarginLabel, MarginSection } from "@/components/ui/notes";
import { getAdjacentProjects, getProject, projects, type ProjectImage } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata(props: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: project.title,
    description: project.summary,
    path: `/projects/${slug}`,
  });
}

/** screenshot pinned to the page like a printed figure, with a numbered caption */
function Figure({
  image,
  n,
  preload = false,
}: {
  image: ProjectImage;
  n: number;
  preload?: boolean;
}) {
  return (
    <figure>
      <div className="border border-rule bg-bg-sunk p-2 md:p-3">
        <Image
          src={image.src}
          alt={image.alt}
          placeholder="blur"
          preload={preload}
          quality={90}
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        <span className="font-serif text-base text-accent italic">Figure {n}.</span> {image.caption}
      </figcaption>
    </figure>
  );
}

export default async function ProjectPage(props: PageProps<"/projects/[slug]">) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  const { next } = getAdjacentProjects(slug);
  const images = [project.cover, ...(project.gallery ?? [])].filter(
    (image): image is ProjectImage => Boolean(image),
  );

  return (
    <article>
      <header className="grid gap-4 pt-8 pb-12 md:grid-cols-12 md:gap-10 md:pt-16 md:pb-16">
        <div className="md:col-span-3 md:pt-16">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg"
          >
            <ArrowLeft className="size-4" /> All projects
          </Link>
          <p className="mt-2">
            <MarginLabel>{project.tagline}</MarginLabel>
          </p>
        </div>
        <div className="md:col-span-9 md:pt-16">
          <ViewTransition name={`title-${project.slug}`} share="title-morph" default="none">
            <h1 className="max-w-[18ch] font-serif text-title text-balance">{project.title}</h1>
          </ViewTransition>
          <p className="rise mt-6 max-w-[58ch] text-lg leading-relaxed text-fg-soft md:text-xl">
            {project.summary}
          </p>
          <p className="mt-4 text-sm text-muted">
            {project.role}, {project.year}. {project.status}.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2 font-medium text-accent"
              >
                <span className="link-draw">{link.label}</span>
                <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ))}
          </div>
        </div>
      </header>

      <MarginSection label="In short" id="in-short">
        <ol className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
          {project.highlights.map((item, i) => (
            <li key={item} className="grid grid-cols-[1.75rem_1fr] leading-relaxed">
              <span className="font-serif text-accent italic">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ol>
      </MarginSection>

      {images[0] ? (
        <div className="mt-16 md:mt-20">
          <Figure image={images[0]} n={1} preload />
        </div>
      ) : null}

      <MarginSection label="The problem" id="problem" className="mt-16 md:mt-24">
        <p className="max-w-[60ch] font-serif text-2xl leading-snug text-pretty md:text-3xl">
          {project.problem}
        </p>
      </MarginSection>

      <MarginSection label="What I built" id="built" className="mt-16 md:mt-20">
        <ol className="space-y-4">
          {project.built.map((item, i) => (
            <li
              key={item}
              className="grid max-w-[68ch] grid-cols-[1.75rem_1fr] leading-relaxed text-fg-soft"
            >
              <span className="font-serif text-accent italic">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ol>
        {images.slice(1).map((image, i) => (
          <div key={image.alt} className="mt-12">
            <Figure image={image} n={i + 2} />
          </div>
        ))}
      </MarginSection>

      <MarginSection label="Decisions" id="decisions" className="mt-16 md:mt-20">
        <div className="space-y-6">
          {project.decisions.map((decision) => (
            <aside
              key={decision.title}
              className="max-w-[64ch] border-l-2 border-accent bg-bg-sunk px-5 py-4"
            >
              <h3 className="font-serif text-2xl">{decision.title}</h3>
              <p className="mt-2 leading-relaxed text-fg-soft">{decision.body}</p>
            </aside>
          ))}
        </div>
      </MarginSection>

      <MarginSection label="Outcome" id="outcome" className="mt-16 md:mt-20">
        <p className="max-w-[60ch] text-lg leading-relaxed text-fg-soft">{project.outcome}</p>
        <p className="mt-6 max-w-[60ch] leading-relaxed">
          <span className="font-serif text-accent italic">Built with.</span>{" "}
          {project.stack.join(", ")}.
        </p>
      </MarginSection>

      <nav aria-label="More projects" className="mt-24 md:mt-32">
        <Link
          href={next ? `/projects/${next.slug}` : "/experience"}
          className="group grid gap-2 border-t border-rule-strong py-10 md:grid-cols-12 md:gap-10 md:py-14"
        >
          <span className="font-serif text-xl text-muted italic md:col-span-3">Turn the page</span>
          <span className="md:col-span-9">
            <span className="text-sm text-muted">{next ? "Next project" : "Experience"}</span>
            <span className="mt-1 flex items-center justify-between gap-6 font-serif text-title transition-colors group-hover:text-accent">
              {next ? next.title : "Where I have worked"}
              <ArrowRight className="size-8 shrink-0 transition-transform duration-300 group-hover:translate-x-2 md:size-12" />
            </span>
          </span>
        </Link>
      </nav>
    </article>
  );
}
