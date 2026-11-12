import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";
import { CardShell, CardTray } from "@/components/ui/nested-card";
import type { SetupGroup, SetupItem } from "@/data/setup";
import { cn } from "@/lib/utils";

const TILE_BG = { cream: "bg-[#f4f1ea]", white: "bg-white" } as const;

function ToolIcon({ item, large }: { item: SetupItem; large?: boolean }) {
  if (!item.icon) {
    return null;
  }
  const size = large ? 48 : 24;
  const image = (
    <Image
      alt=""
      className="size-full"
      height={size}
      src={item.icon}
      unoptimized
      width={size}
    />
  );
  if (!item.tile) {
    return (
      <span className={cn("block shrink-0", large ? "size-12" : "size-6")}>
        {image}
      </span>
    );
  }
  return (
    <span
      className={cn(
        "block shrink-0",
        TILE_BG[item.tile],
        large
          ? "size-12 rounded-[11px] p-[7px]"
          : "size-6 rounded-[6px] p-[3px]"
      )}
    >
      {image}
    </span>
  );
}

function MaybeLink({
  item,
  className,
  children,
}: {
  item: SetupItem;
  className: string;
  children: ReactNode;
}) {
  if (!item.href) {
    return <div className={className}>{children}</div>;
  }
  return (
    <a
      className={className}
      href={item.href}
      rel="noopener noreferrer"
      target="_blank"
    >
      {children}
    </a>
  );
}

function GroupCard({
  group,
  children,
}: {
  group: SetupGroup;
  children: ReactNode;
}) {
  return (
    <CardShell as="section">
      <CardTray as="div">{children}</CardTray>
      <div className="flex items-center justify-between gap-4 px-3.5 py-2.5">
        <div className="flex min-w-0 flex-col">
          <h2 className="font-medium text-foreground text-sm">{group.title}</h2>
          {group.footer && (
            <p className="text-muted-foreground text-xs">{group.footer}</p>
          )}
        </div>
        <span className="font-mono text-muted-foreground text-xs tabular-nums">
          {String(group.items.length).padStart(2, "0")}
        </span>
      </div>
    </CardShell>
  );
}

function IconGrid({ items }: { items: SetupItem[] }) {
  return (
    <ul className="grid grid-cols-3 px-2.5 py-3.5 sm:grid-cols-5">
      {items.map((item) => (
        <li key={item.name}>
          <MaybeLink
            className="setup-tile pop-host relative flex flex-col items-center gap-1.5 rounded-xl py-2 outline-none"
            item={item}
          >
            <ToolIcon item={item} large />
            <span className="text-center text-foreground text-xs">
              {item.name}
            </span>
            {item.note && (
              <span
                aria-hidden
                className="pop pointer-events-none absolute bottom-full left-1/2 z-10 block pb-1"
              >
                <span className="block whitespace-nowrap rounded-[10px] bg-foreground px-2.5 py-1.5 font-medium text-background text-xs">
                  {item.note}
                </span>
              </span>
            )}
          </MaybeLink>
        </li>
      ))}
    </ul>
  );
}

function Rows({ items }: { items: SetupItem[] }) {
  return (
    <ul className="px-1.5 py-1.5">
      {items.map((item) => (
        <li key={item.name}>
          <MaybeLink
            className="flex items-center gap-2.5 rounded-[12px] px-2 py-1.5 transition-colors hover:bg-foreground/5"
            item={item}
          >
            <ToolIcon item={item} />
            <span className="truncate text-foreground text-sm">
              {item.name}
            </span>
            <span className="ml-auto shrink-0 text-[13px] text-muted-foreground">
              {item.note}
            </span>
          </MaybeLink>
        </li>
      ))}
    </ul>
  );
}

// cli on the left, the shorter groups stacked on the right.
function RowGroups({ groups, delay }: { groups: SetupGroup[]; delay: number }) {
  const [first, ...rest] = groups;
  if (!first) {
    return null;
  }
  return (
    <div className="grid gap-4 sm:grid-cols-2 sm:items-start">
      <Reveal delay={delay}>
        <GroupCard group={first}>
          <Rows items={first.items} />
        </GroupCard>
      </Reveal>
      <div className="flex flex-col gap-4">
        {rest.map((group, i) => (
          <Reveal delay={delay + 0.05 * (i + 1)} key={group.title}>
            <GroupCard group={group}>
              <Rows items={group.items} />
            </GroupCard>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

// the apps card full width, the row groups two-up under it.
export function SetupList({ groups }: { groups: SetupGroup[] }) {
  const grids = groups.filter((g) => g.layout === "grid");
  const rows = groups.filter((g) => g.layout === "rows");

  return (
    <div className="flex flex-col gap-4">
      {grids.map((group) => (
        <Reveal delay={0.1} key={group.title}>
          <GroupCard group={group}>
            <IconGrid items={group.items} />
          </GroupCard>
        </Reveal>
      ))}
      <RowGroups delay={0.16} groups={rows} />
    </div>
  );
}
