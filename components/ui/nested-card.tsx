import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

// Concentric corners: 20px shell - (1px padding + 1px border) = 18px tray.
// Spans by default so the cards can sit inside a paragraph.

interface NestedCardProps {
  as?: "span" | "div" | "section";
  className?: string;
  children: ReactNode;
}

export const cardShellClass =
  "rounded-[20px] border border-foreground/10 bg-muted p-px shadow-[0_12px_32px_rgb(0_0_0/0.1)] dark:shadow-[0_12px_32px_rgb(0_0_0/0.35)]";

export function CardShell({
  as: Tag = "span",
  className,
  children,
}: NestedCardProps) {
  return (
    <Tag className={cn("block", cardShellClass, className)}>{children}</Tag>
  );
}

export function CardTray({
  as: Tag = "span",
  className,
  children,
}: NestedCardProps) {
  return (
    <Tag
      className={cn(
        "block rounded-[18px] border border-foreground/10 bg-card shadow-xs",
        className
      )}
    >
      {children}
    </Tag>
  );
}
