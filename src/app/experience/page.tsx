import { ButtonLink } from "@/components/ui/button-link";
import { Download } from "@/components/ui/icons";
import { NextPage } from "@/components/ui/next-page";
import { MarginSection } from "@/components/ui/notes";
import { PageIntro } from "@/components/ui/page-intro";
import { credentials, education, experience } from "@/content/profile";
import { pageMetadata } from "@/lib/metadata";
import { placeSpan, toYear } from "@/lib/timeline";
import { cn } from "@/lib/cn";

export const metadata = pageMetadata({
  title: "Experience",
  description:
    "Vishwa Patel's experience: licensed financial associate, four years teaching martial arts, two years in high volume retail, and Computer Science at Western.",
  path: "/experience",
});

const letters = "abcdefgh";

// build date keeps the page static; "present" bars grow on each deploy
const asOf = new Date(`${process.env.NEXT_PUBLIC_BUILD_DATE ?? "2026-12-01"}T12:00:00`);

function Timeline() {
  const spans = experience.map((role) => ({
    role,
    start: toYear(role.start, asOf),
    end: toYear(role.end, asOf),
  }));
  const min = Math.floor(Math.min(...spans.map((s) => s.start)));
  const max = Math.ceil(Math.max(...spans.map((s) => s.end)));
  const years = Array.from({ length: max - min + 1 }, (_, i) => min + i);

  return (
    <figure className="mt-2">
      <ol className="space-y-4">
        {spans.map(({ role, start, end }) => {
          const place = placeSpan(start, end, min, max);
          return (
            <li
              key={role.company}
              className="grid gap-1.5 md:grid-cols-[11rem_1fr] md:items-center md:gap-6"
            >
              <span className="text-sm font-medium">{role.company}</span>
              <span className="relative block h-7 bg-bg-sunk">
                <span
                  className={cn(
                    "absolute inset-y-0 flex items-center overflow-hidden px-2 text-xs whitespace-nowrap",
                    role.current ? "bg-accent text-accent-ink" : "bg-fg-soft text-bg",
                  )}
                  style={{ left: `${place.left}%`, width: `${place.width}%` }}
                >
                  {role.start} to {role.end}
                </span>
              </span>
            </li>
          );
        })}
      </ol>
      <div aria-hidden className="mt-3 md:ml-[calc(11rem+1.5rem)]">
        <div className="tabular flex justify-between border-t border-rule pt-2 text-xs text-muted">
          {years.map((year, i) => (
            <span key={year} className={cn(i % 2 === 1 && "hidden sm:inline")}>
              {year}
            </span>
          ))}
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-muted">
        Roles overlap: I have worked or taught alongside school since 2019.
      </figcaption>
    </figure>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageIntro
        label="Experience"
        title={
          <>
            Seven years of <em className="text-accent">showing up</em> for people.
          </>
        }
        lede="Teaching a room of students, running a busy counter and advising clients taught me the parts of engineering that are not code: explaining clearly, being reliable, and owning the result."
      />

      <MarginSection label="At a glance" id="timeline">
        <Timeline />
      </MarginSection>

      {experience.map((role, i) => (
        <MarginSection
          key={role.company}
          label={role.company}
          number={String(i + 1)}
          id={`role-${i}`}
          className="mt-16 md:mt-20"
          note={<span className="text-muted">{role.type}</span>}
        >
          <h3 className="font-serif text-3xl md:text-4xl">{role.title}</h3>
          <p className="tabular mt-1 text-sm text-muted">
            {role.start} to {role.end}
          </p>
          <p className="mt-4 max-w-[60ch] text-lg leading-relaxed text-pretty">{role.summary}</p>
          <ol className="mt-5 space-y-3">
            {role.points.map((point, j) => (
              <li
                key={point}
                className="grid max-w-[72ch] grid-cols-[1.75rem_1fr] leading-relaxed text-fg-soft"
              >
                <span className="font-serif text-accent italic">{letters[j]}.</span>
                {point}
              </li>
            ))}
          </ol>
        </MarginSection>
      ))}

      <MarginSection label="Education" id="education" className="mt-16 md:mt-20">
        <h3 className="font-serif text-3xl md:text-4xl">{education.school}</h3>
        <p className="mt-1 text-sm text-muted">{education.period}</p>
        <p className="mt-4 text-lg text-fg-soft">{education.degree}</p>
        <p className="mt-5 max-w-[64ch] leading-relaxed text-fg-soft">
          <span className="font-serif text-accent italic">Coursework.</span>{" "}
          {education.coursework.join(", ")}.
        </p>
      </MarginSection>

      <MarginSection label="Licences" id="licences" className="mt-16 md:mt-20">
        <ul className="space-y-6">
          {credentials.map((credential) => (
            <li key={credential.name}>
              <h3 className="font-serif text-3xl md:text-4xl">{credential.name}</h3>
              <p className="mt-1 text-sm text-muted">
                {credential.issuer}, {credential.year}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-10">
          <ButtonLink href="/resume" variant="outline" icon={<Download />}>
            Full resume
          </ButtonLink>
        </div>
      </MarginSection>

      <NextPage href="/about" label="The person behind the work" note="About" />
    </>
  );
}
