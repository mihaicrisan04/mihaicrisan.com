"use client";

import { type ReactNode, useState } from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { cardShellClass } from "@/components/ui/nested-card";
import { cn } from "@/lib/utils";
import { GithubContributionChart } from "./github-contribution-chart";

interface GithubHoverCardProps {
  usernames: string[];
  children: ReactNode;
}

export function GithubHoverCard({ usernames, children }: GithubHoverCardProps) {
  // mounts lazily while the pointer is already over the trigger, so it
  // starts open and radix takes over from the next pointer event
  const [open, setOpen] = useState(true);
  const weeks = usernames.length > 1 ? 16 : 20;

  return (
    <HoverCard
      closeDelay={120}
      onOpenChange={setOpen}
      open={open}
      openDelay={150}
    >
      <HoverCardTrigger asChild>{children}</HoverCardTrigger>
      <HoverCardContent
        align="end"
        alignOffset={8}
        className={cn("flex w-auto gap-[3px]", cardShellClass)}
        side="top"
        sideOffset={10}
      >
        {usernames.map((username) => (
          <GithubContributionChart
            key={username}
            username={username}
            weeks={weeks}
          />
        ))}
      </HoverCardContent>
    </HoverCard>
  );
}
