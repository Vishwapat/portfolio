import { ProjectRow } from "@/components/projects/project-row";
import { ButtonLink } from "@/components/ui/button-link";
import { GitHub } from "@/components/ui/icons";
import { NextPage } from "@/components/ui/next-page";
import { MarginSection } from "@/components/ui/notes";
import { PageIntro } from "@/components/ui/page-intro";
import { site } from "@/config/site";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Vishwa Patel: a full stack allocation engine, a live analytics dashboard and this portfolio, each built end to end.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        label="Projects"
        title={
          <>
            Small list, <em className="text-accent">finished</em> work.
          </>
        }
        lede="Every project is tested, and all but the team course project have public code and a live demo. Each page walks through the problem, what I built, the decisions I would defend in an interview, and what I would do next."
      />
      <MarginSection label="Index" id="index">
        <ul className="-mt-7">
          {projects.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      </MarginSection>
      <MarginSection label="In progress" id="in-progress" className="mt-16 md:mt-20">
        <p className="max-w-[52ch] text-lg leading-relaxed text-fg-soft">
          More is on the way. The quickest way to see what I am building right now is my GitHub.
        </p>
        <div className="mt-6">
          <ButtonLink href={site.links.github} external variant="outline" icon={<GitHub />}>
            github.com/Vishwapat
          </ButtonLink>
        </div>
      </MarginSection>
      <NextPage href="/experience" label="Where I have worked" note="Experience" />
    </>
  );
}
