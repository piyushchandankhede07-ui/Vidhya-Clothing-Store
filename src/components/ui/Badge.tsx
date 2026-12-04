import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "gold" | "muted";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  gold: "border-gold/40 bg-gold/12 text-gold-light",
  muted: "border-ivory/15 bg-charcoal/80 text-ivory-secondary",
};

export function Badge({
  children,
  variant = "muted",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em]",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
