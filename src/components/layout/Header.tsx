"use client";

import { BrandLogo, Container } from "@/components/ui";
import { useScrolled } from "@/hooks";
import { cn } from "@/lib/cn";
import { MainNav } from "./MainNav";

export function Header() {
  const isScrolled = useScrolled(12);

  return (
    <header
      id="site-header"
      className={cn(
        "sticky top-0 z-50 h-[var(--header-height)] border-b bg-charcoal/88 backdrop-blur-md transition duration-200",
        isScrolled
          ? "border-gold/30 shadow-[0_8px_28px_rgba(0,0,0,0.45)]"
          : "border-ivory/10"
      )}
    >
      <Container className="flex h-full items-center justify-between gap-4">
        <BrandLogo />
        <MainNav />
      </Container>
    </header>
  );
}
