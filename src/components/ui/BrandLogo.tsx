import Link from "next/link";
import { SITE_CONFIG } from "@/config/site";
import { cn } from "@/lib/cn";

interface BrandLogoProps {
  href?: string;
  className?: string;
}

export function BrandLogo({ href = "/", className }: BrandLogoProps) {
  return (
    <Link
      href={href}
      aria-label={`${SITE_CONFIG.name} home`}
      className={cn("inline-flex items-center gap-3 focus-visible:rounded-sm", className)}
    >
      <span
        aria-hidden="true"
        className="grid h-9 w-9 place-items-center rounded-md border border-gold bg-gold/12 font-display text-2xl font-bold leading-none text-gold-light"
      >
        V
      </span>
      <span className="flex flex-col leading-[1.1]">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.03em] text-ivory">
          {SITE_CONFIG.shortName}
        </span>
        <span className="text-[0.68rem] uppercase tracking-[0.16em] text-gold">
          {SITE_CONFIG.tagline}
        </span>
      </span>
    </Link>
  );
}
