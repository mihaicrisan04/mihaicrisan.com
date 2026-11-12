"use client";

import { Fragment, useEffect, useState } from "react";
import type { WorkNavItem } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { workAnchorId } from "@/lib/work-anchor";

const MIN_VISIBLE_RATIO = 0.35;

function useInViewSlugs(items: WorkNavItem[]) {
  const [inViewSlugs, setInViewSlugs] = useState<string[]>([]);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const inView: string[] = [];
      for (const item of items) {
        const el = document.getElementById(workAnchorId(item.slug));
        if (!el) {
          continue;
        }
        const rect = el.getBoundingClientRect();
        const visible = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
        if (visible >= rect.height * MIN_VISIBLE_RATIO) {
          inView.push(item.slug);
        }
      }
      setInViewSlugs((prev) =>
        prev.length === inView.length && prev.every((s, i) => s === inView[i])
          ? prev
          : inView
      );
    };

    const onScroll = () => {
      if (!raf) {
        raf = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) {
        cancelAnimationFrame(raf);
      }
    };
  }, [items]);

  return inViewSlugs;
}

// Every project, grouped by year, fixed left of the max-w-2xl (672px) column:
// 50% - 336px is the column edge, minus the 208px width and a 24px gap.
// Marks the projects on screen. Wide screens only.
export function WorkIndex({ items }: { items: WorkNavItem[] }) {
  const inView = useInViewSlugs(items);

  return (
    <nav
      aria-label="projects"
      className="fade fixed top-1/2 left-[calc(50%-336px-232px)] z-30 hidden w-52 -translate-y-1/2 xl:block"
      style={{ "--reveal-delay": "0.2s" } as React.CSSProperties}
    >
      {items.map((item, i) => {
        const on = inView.includes(item.slug);
        return (
          <Fragment key={item.slug}>
            {item.year !== items[i - 1]?.year && (
              <p className="pt-3.5 pb-1.5 font-mono text-[11px] text-muted-foreground first:pt-0">
                {item.year}
              </p>
            )}
            <a
              aria-current={on ? "true" : undefined}
              className="group flex items-center gap-2.5 rounded-sm py-[3px] text-[13px] leading-[18px] outline-none focus-visible:ring-2 focus-visible:ring-ring"
              href={`#${workAnchorId(item.slug)}`}
            >
              <span
                aria-hidden
                className={cn(
                  "h-px shrink-0 transition-[width,background-color] duration-200 ease-snappy",
                  on
                    ? "w-3 bg-foreground"
                    : "w-1.5 bg-muted-foreground/50 group-hover:w-3 group-focus-visible:w-3"
                )}
              />
              <span
                className={cn(
                  "truncate transition-colors",
                  on
                    ? "font-medium text-foreground"
                    : "text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground"
                )}
              >
                {item.name}
              </span>
            </a>
          </Fragment>
        );
      })}
    </nav>
  );
}
