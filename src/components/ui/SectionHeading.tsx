import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  id?: string;
  action?: ReactNode;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  action,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="mb-2.5 inline-block text-xs font-semibold uppercase tracking-[0.16em] text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h2
          id={id}
          className="font-display text-3xl font-semibold leading-tight text-ivory sm:text-4xl"
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-2.5 text-sm leading-relaxed text-ivory-secondary sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
