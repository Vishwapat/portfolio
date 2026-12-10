import type { Metadata } from "next";
import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { ProjectRow } from "@/components/projects/project-row";
import { ButtonLink } from "@/components/ui/button-link";
import { ArrowRight, Download } from "@/components/ui/icons";
import { MarginLabel, MarginSection, Mark } from "@/components/ui/notes";
import { PortraitPlate } from "@/components/ui/portrait-plate";
import { site } from "@/config/site";
import { heroNotes, principles, profile } from "@/content/profile";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: { absolute: site.title },
  alternates: { canonical: "/" },
};

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

function Ref({ n }: { n: number }) {
  return (
    <sup className="ml-1 align-super font-sans text-[0.22em] font-medium not-italic">
      <a
        href={`#note-${n}`}
        aria-label={`Footnote ${n}`}
        className="inline-grid size-[1.7em] place-items-center border border-accent text-accent transition-colors hover:bg-accent hover:text-accent-ink"
      >
        {n}
      </a>
    </sup>
  );
}

export default function HomePage() {
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="grid gap-8 pt-12 pb-20 md:grid-cols-12 md:gap-10 md:pt-24 md:pb-28"
      >
        <div className="rise md:col-span-3 md:pt-5" style={delay(0)}>
          <MarginLabel>Hello.</MarginLabel>
          <p className="mt-3 inline-flex items-center gap-2 text-sm text-fg">
            <span aria-hidden className="pulse-dot size-2 bg-accent" />
            {profile.availability}
          </p>
        </div>

        <div className="md:col-span-9">
          <h1
            id="hero-title"
            className="rise max-w-[17ch] font-serif text-display text-balance"
            style={delay(1)}
          >
            I build full stack software
            <Ref n={1} /> and I can <em className="text-accent">explain</em> every line of it.
            <Ref n={2} />
          </h1>

          <div className="mt-12 grid gap-10 md:grid-cols-9 md:gap-10">
            <div className="md:col-span-6">
              <p
                className="rise max-w-[54ch] text-lg leading-relaxed text-pretty text-fg-soft md:text-xl"
                style={delay(2)}
              >
                I&apos;m Vishwa, a third year Computer Science student at Western. I take projects{" "}
                <Mark>from the database to the screen</Mark>, test them before anyone else touches
                them, and write them up so a newcomer can follow along.
              </p>

              <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={delay(3)}>
                <ButtonLink href="/projects" icon={<ArrowRight />} className="sm:min-w-52">
                  See the projects
                </ButtonLink>
                <ButtonLink
                  href="/resume"
                  variant="outline"
                  icon={<Download />}
                  className="sm:min-w-52"
                >
                  Resume
                </ButtonLink>
              </div>

              <ol
                className="rise mt-12 space-y-4 border-t border-rule pt-6 text-sm"
                style={delay(4)}
                aria-label="Footnotes"
              >
                {heroNotes.map((note, i) => (
                  <li
                    key={note.id}
                    id={note.id}
                    className="grid scroll-mt-24 grid-cols-[1.75rem_1fr]"
                  >
                    <span className="tabular font-medium text-accent">{i + 1}</span>
                    <span className="leading-relaxed text-fg-soft">
                      {note.text}{" "}
                      <Link href={note.href} className="link-draw whitespace-nowrap text-fg">
                        {note.link}
                      </Link>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rise md:col-span-3" style={delay(3)}>
              <PortraitPlate photo={portrait} className="w-[60%] max-w-72 md:w-full" />
            </div>
          </div>
        </div>
      </section>

      <MarginSection
        label="Projects"
        number="1"
        id="projects"
        note={
          <Link href="/projects" className="link-draw text-muted hover:text-fg">
            Full index
          </Link>
        }
      >
        <ul className="-mt-7">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      </MarginSection>

      <MarginSection label="How I work" number="2" id="how-i-work" className="mt-20 md:mt-28">
        <ol>
          {principles.map((principle) => (
            <li
              key={principle.title}
              className="grid gap-3 border-b border-rule py-7 first:pt-0 last:border-b-0 md:grid-cols-9 md:gap-10"
            >
              <h3 className="font-serif text-4xl md:col-span-3 md:text-5xl">{principle.title}</h3>
              <p className="max-w-[58ch] leading-relaxed text-pretty text-fg-soft md:col-span-6 md:pt-2">
                {principle.body}
              </p>
            </li>
          ))}
        </ol>
      </MarginSection>

      <MarginSection label="Office hours" number="3" id="office-hours" className="mt-20 md:mt-28">
        <p className="max-w-[24ch] font-serif text-title text-balance">
          Hiring for summer 2027? My door is <em className="text-accent">open.</em>
        </p>
        <p className="mt-6 max-w-[52ch] text-lg leading-relaxed text-fg-soft">
          Internships, co-ops, or a project you want a second pair of hands on. Leave a note and I
          will get back to you.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact" icon={<ArrowRight />} className="sm:min-w-52">
            Leave a note
          </ButtonLink>
        </div>
      </MarginSection>
    </>
  );
}
