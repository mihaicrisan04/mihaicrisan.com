export interface SetupItem {
  name: string;
  note: string;
  href?: string;
  // app icons ship their own tile; bare logos get a cream or white one
  icon?: string;
  tile?: "cream" | "white";
}

export interface SetupGroup {
  title: string;
  // "grid" groups render as an icon grid, the rest as rows
  layout: "grid" | "rows";
  items: SetupItem[];
  footer?: string;
}

export const setupGroups: SetupGroup[] = [
  {
    title: "cli",
    layout: "rows",
    items: [
      {
        name: "mise",
        icon: "/setup/mise.png",
        tile: "cream",
        note: "goated",
        href: "https://mise.jdx.dev",
      },
      {
        name: "bun",
        icon: "/setup/bun.png",
        tile: "cream",
        note: "js runtime + pm",
        href: "https://bun.com",
      },
      {
        name: "brew",
        icon: "/setup/homebrew.png",
        tile: "cream",
        note: "goated",
        href: "https://brew.sh",
      },
      {
        name: "claude code",
        icon: "/setup/claude.png",
        note: "main ai",
        href: "https://claude.com/claude-code",
      },
      {
        name: "codex",
        icon: "/setup/codex.png",
        tile: "white",
        note: "",
        href: "https://github.com/openai/codex",
      },
      {
        name: "superfile",
        icon: "/setup/spf.png",
        tile: "cream",
        note: "file manager",
        href: "https://github.com/yorukot/superfile",
      },
    ],
    footer: "plus custom cli apps + widgets, all in the dotfiles.",
  },
  {
    title: "hardware",
    layout: "rows",
    items: [
      {
        name: "macbook pro m5 pro",
        icon: "/setup/laptop.png",
        tile: "cream",
        note: "daily driver",
      },
      {
        name: "airpods",
        icon: "/setup/airpods.png",
        tile: "cream",
        note: "a must",
      },
    ],
  },
  {
    title: "apps",
    layout: "grid",
    items: [
      {
        name: "raycast",
        icon: "/setup/raycast.png",
        note: "the goat",
        href: "https://raycast.com",
      },
      {
        name: "rex",
        icon: "/setup/rex.png",
        note: "terminal by superlogical",
        href: "https://superlogical.com",
      },
      {
        name: "t3 code",
        icon: "/setup/t3-code.png",
        note: "agentic development",
        href: "https://github.com/pingdotgg/t3code",
      },
      {
        name: "zed",
        icon: "/setup/zed.png",
        note: "when i need to see code",
        href: "https://zed.dev",
      },
      {
        name: "paper",
        icon: "/setup/paper.png",
        note: "design canvas, i love it",
        href: "https://paper.design",
      },
      {
        name: "dia",
        icon: "/setup/dia.png",
        note: "browser",
        href: "https://www.diabrowser.com",
      },
      {
        name: "shottr",
        icon: "/setup/shottr.png",
        note: "screenshots",
        href: "https://shottr.cc",
      },
      {
        name: "yaak",
        icon: "/setup/yaak.png",
        note: "postman alternative",
        href: "https://yaak.app",
      },
      {
        name: "datagrip",
        icon: "/setup/datagrip.png",
        note: "database ide",
        href: "https://www.jetbrains.com/datagrip",
      },
      {
        name: "thaw",
        icon: "/setup/thaw.png",
        note: "bartender alternative",
        href: "https://github.com/stonerl/Thaw",
      },
      {
        name: "lookaway",
        icon: "/setup/lookaway.png",
        note: "eye breaks",
        href: "https://lookaway.app",
      },
      {
        name: "betterdisplay",
        icon: "/setup/betterdisplay.png",
        note: "display config",
        href: "https://github.com/waydabber/BetterDisplay",
      },
      {
        name: "karabiner",
        icon: "/setup/karabiner-elements.png",
        note: "keyboard remap",
        href: "https://karabiner-elements.pqrs.org",
      },
      {
        name: "screen studio",
        icon: "/setup/screen-studio.png",
        note: "screen recording",
        href: "https://screen.studio",
      },
      {
        name: "homerow",
        icon: "/setup/homerow.png",
        note: "keyboard mouse",
        href: "https://homerow.app",
      },
    ],
  },
  {
    title: "dotfiles",
    layout: "rows",
    items: [
      {
        name: "mihaicrisan04/dotfiles",
        note: "everything, stowed",
        href: "https://github.com/mihaicrisan04/dotfiles",
      },
    ],
  },
];

export const setupTotal = setupGroups.reduce(
  (acc, g) => acc + g.items.length,
  0
);
