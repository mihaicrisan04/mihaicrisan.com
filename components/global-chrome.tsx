"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ProgressiveBlur } from "@/components/motion-primitives/progressive-blur";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const EMAIL = "crisanmihai2004@gmail.com";

function EmailCopy() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = () => {
    navigator.clipboard.writeText(EMAIL).catch(() => {
      // clipboard access can fail in some environments — non-critical
    });
    setCopied(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => setCopied(false), 1800);
  };

  useEffect(
    () => () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    },
    []
  );

  return (
    <button
      className="cursor-pointer transition-colors hover:text-foreground"
      onClick={handleClick}
      type="button"
    >
      {copied ? "copied" : "email"}
    </button>
  );
}

// Content softens where it meets a screen edge. The blur only covers the outer
// part, where the scrim is already dense, so neither starts with a visible
// line. The top one waits until the page has scrolled.
function EdgeFade({
  edge,
  className,
}: {
  edge: "top" | "bottom";
  className?: string;
}) {
  const top = edge === "top";
  const layer = top ? "scroll-reveal" : undefined;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none fixed inset-x-0 z-40",
        top ? "top-0 h-20" : "bottom-0 h-36",
        className
      )}
    >
      <ProgressiveBlur
        blurIntensity={0.8}
        blurLayers={6}
        className={cn(
          "absolute inset-x-0",
          top ? "top-0 h-10" : "bottom-0 h-20"
        )}
        direction={edge}
        layerClassName={layer}
      />
      <div
        className={cn(
          "edge-scrim absolute inset-0",
          top && "-scale-y-100",
          layer
        )}
      />
    </div>
  );
}

export function GlobalChrome() {
  const pathname = usePathname();

  return (
    <>
      {pathname !== "/" && (
        <>
          <EdgeFade className="hidden lg:block" edge="top" />
          {/* the bottom one only where the footer sits over the text column */}
          <EdgeFade className="lg:hidden" edge="bottom" />
        </>
      )}

      <div
        className="fade pointer-events-none fixed inset-x-6 bottom-6 z-50 flex items-center justify-between font-mono text-xs"
        style={{ "--reveal-delay": "0.3s" } as React.CSSProperties}
      >
        <nav className="pointer-events-auto flex items-center gap-4 text-muted-foreground">
          <Link
            className="transition-colors hover:text-foreground"
            href="/work"
          >
            work
          </Link>
          <Link
            className="transition-colors hover:text-foreground"
            href="/setup"
          >
            setup
          </Link>
          <a
            className="transition-colors hover:text-foreground"
            href="/cv.pdf"
            rel="noopener noreferrer"
            target="_blank"
          >
            cv
          </a>
          <EmailCopy />
        </nav>

        <div className="pointer-events-auto">
          <ThemeToggle />
        </div>
      </div>
    </>
  );
}
