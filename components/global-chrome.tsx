"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ProgressiveBlur } from "@/components/motion-primitives/progressive-blur";
import { ThemeToggle } from "@/components/theme-toggle";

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

// One fade across the whole bottom edge so content softens under the footer.
// The blur only covers the lower part, where the scrim is already dense, so
// neither starts with a visible line.
function BottomFade() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 bottom-0 z-40 h-36"
    >
      <ProgressiveBlur
        blurIntensity={0.8}
        blurLayers={6}
        className="absolute inset-x-0 bottom-0 h-20"
        direction="bottom"
      />
      <div className="absolute inset-0 bottom-scrim" />
    </div>
  );
}

export function GlobalChrome() {
  const pathname = usePathname();

  return (
    <>
      {pathname !== "/" && <BottomFade />}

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
