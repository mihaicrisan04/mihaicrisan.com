import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { CardShell, CardTray } from "@/components/ui/nested-card";

export interface StickerPreview {
  image: string;
  title: string;
  blurb: string;
}

interface LinkStickerProps {
  href: string;
  sticker: string;
  tilt: number;
  dropDelay: number;
  preview: StickerPreview | null;
  children: ReactNode;
}

// A project link with its logo as a tilted sticker in front of the name.
// All motion is CSS, see .link-sticker in globals.css.
export function LinkSticker({
  href,
  sticker,
  tilt,
  dropDelay,
  preview,
  children,
}: LinkStickerProps) {
  const style = {
    "--tilt": `${tilt}deg`,
    "--drop-delay": `${dropDelay}s`,
  } as CSSProperties;

  return (
    <span
      className="link-sticker pop-host relative whitespace-nowrap"
      style={style}
    >
      <Link
        className="font-medium text-foreground transition-opacity hover:opacity-80"
        href={href}
      >
        <span
          aria-hidden
          className="sticker-drop mr-1.5 inline-block align-[-6px]"
        >
          <span className="sticker block size-[24px] rounded-[7px] bg-[#f4f1ea] p-[2px] shadow-[0_2px_6px_rgb(0_0_0/0.35)]">
            <Image
              alt=""
              className="size-full rounded-[5px]"
              height={20}
              src={sticker}
              unoptimized
              width={20}
            />
          </span>
        </span>
        {children}
      </Link>
      {preview ? (
        <span
          aria-hidden
          className="pop pointer-events-none absolute bottom-full left-1/2 z-50 block pb-3"
        >
          <CardShell className="w-[264px]">
            <CardTray className="p-px">
              <Image
                alt=""
                className="aspect-[16/10] w-full rounded-[16px] object-cover"
                height={320}
                sizes="256px"
                src={preview.image}
                width={512}
              />
            </CardTray>
            <span className="block px-3 py-2.5">
              <span className="flex items-center gap-2 font-medium text-foreground text-sm">
                <span className="block size-5 shrink-0 rounded-[6px] bg-[#f4f1ea] p-[1.5px]">
                  <Image
                    alt=""
                    className="size-full rounded-[4.5px]"
                    height={17}
                    src={sticker}
                    unoptimized
                    width={17}
                  />
                </span>
                {preview.title}
              </span>
              <span className="line-clamp-2 block whitespace-normal pt-1 text-muted-foreground text-xs leading-[17px]">
                {preview.blurb}
              </span>
            </span>
          </CardShell>
        </span>
      ) : null}
    </span>
  );
}
