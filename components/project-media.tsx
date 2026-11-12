import Image from "next/image";
import { HoverVideo } from "@/components/hover-video";
import type { Project } from "@/lib/projects";

const FALLBACK_MESSAGES = [
  "probably a backend only here",
  "just wait for it. coming soon",
  "no pics here, sorry",
  "still taking pictures for this one haha",
] as const;

function fallbackMessageFor(slug: string) {
  let hash = 0;
  for (const ch of slug) {
    hash = (hash * 31 + ch.charCodeAt(0)) % 2_147_483_647;
  }
  return FALLBACK_MESSAGES[Math.abs(hash) % FALLBACK_MESSAGES.length];
}

const MEDIA_FADE =
  "opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100";
const SIZES = "(min-width: 768px) 640px, 100vw";

// Poster, plus the preview video or gif that plays while the parent `group`
// is hovered. Fills the nearest positioned ancestor. Decorative: the caption
// next to it names the project.
export function ProjectMedia({
  project,
  priority,
}: {
  project: Project;
  priority?: boolean;
}) {
  const posterSrc = project.preview?.image ?? project.images[0]?.src ?? null;
  const videoSrc = project.preview?.video;
  const gifSrc = project.preview?.gif;

  return (
    <>
      {posterSrc ? (
        <Image
          alt=""
          className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.02]"
          fill
          priority={priority}
          sizes={SIZES}
          src={posterSrc}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-muted/50 via-muted/30 to-muted/50">
          <span className="px-6 text-center font-mono text-muted-foreground text-xs italic">
            {fallbackMessageFor(project.slug)}
          </span>
        </div>
      )}

      {videoSrc && (
        <HoverVideo
          className={`absolute inset-0 h-full w-full object-cover ${MEDIA_FADE}`}
          src={videoSrc}
        />
      )}

      {!videoSrc && gifSrc && (
        <Image
          alt=""
          aria-hidden
          className={`object-cover ${MEDIA_FADE}`}
          fill
          sizes={SIZES}
          src={gifSrc}
          unoptimized
        />
      )}
    </>
  );
}
