import Link from "next/link";
import portrait from "@/assets/portrait.webp";
import { NextPage } from "@/components/ui/next-page";
import { MarginSection, Mark } from "@/components/ui/notes";
import { PageIntro } from "@/components/ui/page-intro";
import { PortraitPlate } from "@/components/ui/portrait-plate";
import { facts, now, skills } from "@/content/profile";
import { projectsUsing } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Vishwa Patel: a full stack developer and Computer Science student at Western who taught for four years and earned a professional licence while studying.",
  path: "/about",
});

function Evidence({ skill }: { skill: string }) {
  const used = projectsUsing(skill);
  if (used.length === 0) return <span className="text-muted">Coursework and practice</span>;
  return (
    <span className="flex flex-wrap gap-x-3 gap-y-1">
      {used.map((project) => (
        <Link
          key={project.slug}
          href={`/projects/${project.slug}`}
          className="link-draw text-accent"
        >
          {project.title}
        </Link>
      ))}
    </span>
  );
}

export default function AboutPage() {
  const proven = skills.flatMap((group) => group.items).filter((s) => projectsUsing(s).length > 0);

  return (
    <>
      <PageIntro
        label="About"
        title={
          <>
            I learned to <em className="text-accent">explain</em> things before I learned to build
            them.
          </>
        }
      />

      <MarginSection label="The story" id="story">
        <div className="grid gap-12 md:grid-cols-9 md:gap-10">
          <div className="space-y-6 text-lg leading-relaxed text-pretty text-fg-soft md:col-span-6">
            <p>
              My first job was teaching. For four years I co-instructed martial arts classes for
              everyone from young kids to adults, and helped keep more than fifty members coming
              back. Teaching the same technique to a seven year old and an adult in the same hour
              forces you to <Mark>explain one idea five different ways</Mark>. I still use that
              every time I write a README or a pull request.
            </p>
            <p>
              Two years at Fortinos taught me that reliability is a habit: you do the boring thing
              correctly every time, especially when it is busy. Then I earned my LLQP licence while
              studying full time, and started helping clients make sense of their money. I kept
              doing the same reasoning across the table, so I went home and{" "}
              <Mark>wrote it as code, with tests</Mark>.
            </p>
            <p>
              Now I build full stack software the way I was taught to work with people: patiently,
              in plain language, and with proof. I would rather{" "}
              <Mark>finish a few things properly</Mark> than start many, and every project here is
              public so you can judge the work, not just the description.
            </p>
          </div>

          <aside className="md:col-span-3">
            <PortraitPlate photo={portrait} className="w-[60%] max-w-64 md:w-full" />
            <dl className="mt-6 space-y-4 text-sm">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="font-serif text-base text-accent italic">{fact.label}</dt>
                  <dd className="mt-0.5">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </MarginSection>

      <MarginSection label="This term" id="this-term" className="mt-20 md:mt-28">
        <ol className="space-y-4">
          {now.map((item, i) => (
            <li key={item} className="grid grid-cols-[1.75rem_1fr] text-lg leading-relaxed">
              <span className="font-serif text-accent italic">{i + 1}.</span>
              {item}
            </li>
          ))}
        </ol>
      </MarginSection>

      <MarginSection
        label="Skills, with receipts"
        id="skills"
        className="mt-20 md:mt-28"
        note={
          <span className="text-muted">
            {proven.length} of {skills.flatMap((g) => g.items).length} are used in a project on this
            site. Click one to check.
          </span>
        }
      >
        <table className="w-full border-collapse text-left">
          <caption className="sr-only">Skills and the projects that use them</caption>
          <thead>
            <tr className="border-b border-rule-strong text-sm">
              <th scope="col" className="w-1/3 pb-3 font-medium">
                Skill
              </th>
              <th scope="col" className="pb-3 font-medium">
                Where you can see it
              </th>
            </tr>
          </thead>
          {skills.map((group) => (
            <tbody key={group.label}>
              <tr>
                <th
                  scope="rowgroup"
                  colSpan={2}
                  className="pt-8 pb-2 font-serif text-xl font-normal text-accent italic"
                >
                  {group.label}
                </th>
              </tr>
              {group.items.map((skill) => (
                <tr key={skill} className="border-b border-rule align-top text-sm md:text-base">
                  <th scope="row" className="py-2.5 pr-4 font-normal">
                    {skill}
                  </th>
                  <td className="py-2.5">
                    <Evidence skill={skill} />
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </MarginSection>

      <NextPage href="/resume" label="The one page version" note="Resume" />
    </>
  );
}
