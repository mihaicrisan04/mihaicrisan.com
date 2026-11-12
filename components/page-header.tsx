import { PageBack } from "@/components/page-back";
import { Reveal } from "@/components/reveal";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  count?: number;
}

// The standard inner-page header: back link and count, then title + subline.
// Used by /setup and /work.
export function PageHeader({ title, subtitle, count }: PageHeaderProps) {
  return (
    <>
      <Reveal className="mb-12 flex items-center justify-between">
        <PageBack />
        {count === undefined ? null : (
          <span className="font-mono text-muted-foreground/50 text-xs tabular-nums">
            {String(count).padStart(2, "0")}
          </span>
        )}
      </Reveal>

      <Reveal as="header" className="mb-10" delay={0.05}>
        <h1 className="font-semibold text-2xl text-foreground tracking-tight">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 text-base text-muted-foreground">{subtitle}</p>
        ) : null}
      </Reveal>
    </>
  );
}
