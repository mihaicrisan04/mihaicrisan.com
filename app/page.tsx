import Image from "next/image";
import Link from "next/link";
import { LinkGithub } from "@/components/home/link-github";
import { LinkSetup } from "@/components/home/link-setup";
import { LinkShimmer } from "@/components/home/link-shimmer";
import {
  LinkSticker,
  type StickerPreview,
} from "@/components/home/link-sticker";
import { LinkStrikethrough } from "@/components/home/link-strikethrough";
import { Reveal } from "@/components/reveal";
import { getProjectBySlug } from "@/lib/projects";

function previewFor(slug: string): StickerPreview | null {
  const project = getProjectBySlug(slug);
  const image = project?.preview?.image;
  if (!(project && image)) {
    return null;
  }
  return { image, title: project.name, blurb: project.shortDescription };
}

const SIDE_PROJECTS_DELAY = 0.25;

export default function Home() {
  return (
    <div className="home relative flex min-h-svh w-full items-center justify-center overflow-hidden px-6 py-14">
      <div className="w-full max-w-[500px]">
        <Reveal delay={0.05}>
          <h1 className="font-semibold text-2xl text-foreground tracking-tight">
            <span className="name inline-block cursor-default">
              mihai crisan
            </span>
          </h1>
          <p className="mt-1 text-base text-muted-foreground">
            software chef, overly optimistic.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <p className="mt-7 text-lg text-muted-foreground leading-relaxed">
            i cook software in cluj-napoca at{" "}
            <LinkShimmer href="https://wolfpack-digital.com">
              wolfpack digital
            </LinkShimmer>
            , wearing way too many hats.
          </p>
        </Reveal>

        <Reveal delay={SIDE_PROJECTS_DELAY}>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            after hours i&apos;m cooking{" "}
            <LinkSticker
              dropDelay={SIDE_PROJECTS_DELAY + 0.2}
              href="/work/busu-cluj"
              preview={previewFor("busu-cluj")}
              sticker="/stickers/busu.svg"
              tilt={-14}
            >
              busu
            </LinkSticker>
            ,{" "}
            <LinkSticker
              dropDelay={SIDE_PROJECTS_DELAY + 0.27}
              href="/work/plugbay"
              preview={previewFor("plugbay")}
              sticker="/stickers/plugbay.svg"
              tilt={12}
            >
              plugbay
            </LinkSticker>
            ,{" "}
            <LinkSticker
              dropDelay={SIDE_PROJECTS_DELAY + 0.36}
              href="/work/rentn-go"
              preview={previewFor("rentn-go")}
              sticker="/stickers/rentngo.png"
              tilt={-8}
            >
              rentngo
            </LinkSticker>
            .
          </p>
        </Reveal>

        <Reveal delay={0.32}>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            my <LinkSetup href="/setup">setup</LinkSetup> says a lot about me.{" "}
            <Link
              className="font-medium text-foreground transition-opacity hover:opacity-70"
              href="/work"
            >
              /work
            </Link>{" "}
            for the full menu.
          </p>
        </Reveal>

        <Reveal delay={0.42}>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            reach out on{" "}
            <LinkStrikethrough href="https://x.com/mihaicrisann">
              twitter
            </LinkStrikethrough>
            , or see what i&apos;m up to on{" "}
            <LinkGithub
              href="https://github.com/mihaicrisan04"
              usernames={["mihaicrisan04", "mihaicrisann"]}
            >
              github
            </LinkGithub>
            .
          </p>
        </Reveal>
      </div>

      <div
        aria-hidden
        className="avatar-peek pointer-events-none absolute right-[28%] bottom-0 z-0 origin-bottom"
      >
        <Image
          alt=""
          className="drop-shadow-xl"
          height={240}
          src="/avatar-cowboy.png"
          width={240}
        />
      </div>
    </div>
  );
}
