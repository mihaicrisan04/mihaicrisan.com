"use client";

import Image from "next/image";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { ActivityCalendar } from "react-activity-calendar";
import { CardTray } from "@/components/ui/nested-card";
import { cn } from "@/lib/utils";

interface Activity {
  date: string;
  count: number;
  level: number;
}

interface ApiResponse {
  total: Record<string, number>;
  contributions: Activity[];
}

interface GithubUser {
  login: string;
  name: string | null;
  bio: string | null;
  avatar_url: string;
}

const contributionsCache = new Map<string, Activity[]>();
const userCache = new Map<string, GithubUser>();

async function fetchFromOwnApi(username: string): Promise<Activity[]> {
  const res = await fetch(`/api/github/${username}/contributions`);
  if (!res.ok) {
    throw new Error(`github contributions: ${res.status}`);
  }
  const json: { contributions: Activity[] } = await res.json();
  return json.contributions;
}

async function fetchFromJogruber(username: string): Promise<Activity[]> {
  const res = await fetch(
    `https://github-contributions-api.jogruber.de/v4/${username}?y=last`
  );
  if (!res.ok) {
    throw new Error(`github contributions: ${res.status}`);
  }
  const json: ApiResponse = await res.json();
  return json.contributions;
}

async function fetchContributions(username: string): Promise<Activity[]> {
  const cached = contributionsCache.get(username);
  if (cached) {
    return cached;
  }
  const contributions = await fetchFromOwnApi(username).catch(() =>
    fetchFromJogruber(username)
  );
  contributionsCache.set(username, contributions);
  return contributions;
}

async function fetchUser(username: string): Promise<GithubUser> {
  const cached = userCache.get(username);
  if (cached) {
    return cached;
  }
  const res = await fetch(`/api/github/${username}`);
  if (!res.ok) {
    throw new Error(`github user: ${res.status}`);
  }
  const json: GithubUser = await res.json();
  userCache.set(username, json);
  return json;
}

// empty days are a faint step of the text colour, so they match either theme
const EMPTY_DAY = "color-mix(in oklab, var(--foreground) 8%, transparent)";
const LIGHT_THEME = [EMPTY_DAY, "#9be9a8", "#40c463", "#30a14e", "#216e39"];
const DARK_THEME = [EMPTY_DAY, "#0e4429", "#006d32", "#26a641", "#39d353"];

function buildPlaceholder(weeks: number): Activity[] {
  const days = weeks * 7;
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() - (days - 1));
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    return { date: d.toISOString().slice(0, 10), count: 0, level: 0 };
  });
}

interface GithubContributionChartProps {
  username: string;
  weeks?: number;
}

export function GithubContributionChart({
  username,
  weeks = 20,
}: GithubContributionChartProps) {
  const { resolvedTheme } = useTheme();
  const [data, setData] = useState<Activity[] | null>(
    contributionsCache.get(username) ?? null
  );
  const [user, setUser] = useState<GithubUser | null>(
    userCache.get(username) ?? null
  );
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetchContributions(username)
      .then((d) => {
        if (!cancelled) {
          setData(d);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
        }
      });
    fetchUser(username)
      .then((u) => {
        if (!cancelled) {
          setUser(u);
        }
      })
      .catch(() => {
        /* the avatar is optional */
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  if (error) {
    return (
      <CardTray
        as="div"
        className="px-3 py-2.5 font-mono text-muted-foreground text-xs"
      >
        couldn&apos;t load contributions
      </CardTray>
    );
  }

  const isLoading = !data;
  const trimmed = data ? data.slice(-weeks * 7) : buildPlaceholder(weeks);

  const yearTotal = data?.reduce((sum, day) => sum + day.count, 0) ?? null;

  return (
    <div className="flex flex-col">
      <CardTray as="div" className={cn("p-2.5", isLoading && "animate-pulse")}>
        <ActivityCalendar
          blockMargin={2}
          blockRadius={2}
          blockSize={8}
          colorScheme={resolvedTheme === "dark" ? "dark" : "light"}
          data={trimmed}
          fontSize={10}
          showColorLegend={false}
          showMonthLabels={false}
          showTotalCount={false}
          theme={{ light: LIGHT_THEME, dark: DARK_THEME }}
          weekStart={1}
        />
      </CardTray>
      <GithubUserRow total={yearTotal} user={user} username={username} />
    </div>
  );
}

function GithubUserRow({
  user,
  username,
  total,
}: {
  user: GithubUser | null;
  username: string;
  total: number | null;
}) {
  return (
    <div className="flex items-center gap-2 px-3 py-2.5">
      <div className="relative size-6 shrink-0 overflow-hidden rounded-full bg-card">
        {user?.avatar_url && (
          <Image
            alt={user.login}
            className="object-cover"
            fill
            sizes="24px"
            src={user.avatar_url}
          />
        )}
      </div>
      <div className="flex min-w-0 flex-col leading-tight">
        <span className="truncate font-medium text-[13px] text-foreground">
          @{user?.login ?? username}
        </span>
        {total === null ? (
          <span className="mt-0.5 h-3 w-20 animate-pulse rounded bg-card" />
        ) : (
          <span className="truncate text-[11px] text-muted-foreground">
            {total.toLocaleString("en-US")} this year
          </span>
        )}
      </div>
    </div>
  );
}
