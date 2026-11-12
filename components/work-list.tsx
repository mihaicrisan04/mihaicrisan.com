import Link from "next/link";
import { ProjectMedia } from "@/components/project-media";
import { Reveal } from "@/components/reveal";
import type { Project } from "@/lib/projects";
import { workAnchorId } from "@/lib/work-anchor";

export function WorkYear({ year, count }: { year: number; count: number }) {
  return (
    <h2 className="flex items-center gap-3 font-mono font-normal text-xs">
      <span className="text-muted-foreground">{year}</span>
      <span aria-hidden className="h-px flex-1 bg-border" />
      <span className="text-muted-foreground/60 tabular-nums">
        {String(count).padStart(2, "0")}
      </span>
    </h2>
  );
}

interface WorkItemProps {
  project: Project;
  index: number;
  priority?: boolean;
}

export function WorkItem({ project, index, priority }: WorkItemProps) {
  return (
    <Reveal
      as="li"
      className="scroll-mt-16 list-none"
      delay={Math.min(index, 6) * 0.05}
      id={workAnchorId(project.slug)}
    >
      <Link
        className="group block outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
        href={`/work/${project.slug}`}
      >
        <span className="relative block aspect-[3/2] overflow-hidden bg-muted/30">
          <ProjectMedia priority={priority} project={project} />
          {/* keeps dark screenshots from bleeding into the page */}
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 ring-1 ring-foreground/10 ring-inset"
          />
        </span>
        <span className="mt-3 block">
          <span className="block font-medium text-[15px] text-foreground">
            {project.name}
          </span>
          <span className="block text-muted-foreground text-sm leading-snug">
            {project.shortDescription}
          </span>
        </span>
      </Link>
    </Reveal>
  );
}
