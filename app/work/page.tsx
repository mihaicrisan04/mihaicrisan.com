import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { WorkIndex } from "@/components/work-index";
import { WorkItem, WorkYear } from "@/components/work-list";
import { getProjectsGroupedByYear, workNavItems } from "@/lib/projects";

export const metadata = {
  title: "work — mihai crisan",
};

export default function ProjectsPage() {
  const groups = getProjectsGroupedByYear();
  const items = workNavItems(groups);

  return (
    <>
      <WorkIndex items={items} />
      <div className="mx-auto max-w-2xl px-6 pt-12 pb-32">
        <PageHeader count={items.length} title="work" />
        <div className="flex flex-col gap-14">
          {groups.map((group, gi) => (
            <section key={group.year}>
              <Reveal delay={0.1}>
                <WorkYear count={group.projects.length} year={group.year} />
              </Reveal>
              <ul className="mt-6 flex flex-col gap-10">
                {group.projects.map((project, i) => (
                  <WorkItem
                    index={i}
                    key={project.slug}
                    priority={gi === 0 && i === 0}
                    project={project}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
