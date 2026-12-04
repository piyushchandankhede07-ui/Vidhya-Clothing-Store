"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";

interface MainNavProps {
  items?: NavItem[];
}

export function MainNav({ items = PRIMARY_NAV_ITEMS }: MainNavProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 900) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="flex items-center">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="primary-navigation"
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="inline-flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-md border border-ivory/10 bg-surface p-2.5 md:hidden"
      >
        <span
          aria-hidden="true"
          className={cn(
            "h-0.5 w-full rounded bg-ivory transition duration-200",
            isOpen && "translate-y-[7px] rotate-45"
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "h-0.5 w-full rounded bg-ivory transition duration-200",
            isOpen && "opacity-0"
          )}
        />
        <span
          aria-hidden="true"
          className={cn(
            "h-0.5 w-full rounded bg-ivory transition duration-200",
            isOpen && "-translate-y-[7px] -rotate-45"
          )}
        />
      </button>

      <nav
        id="primary-navigation"
        aria-label="Primary navigation"
        className={cn(
          "fixed inset-x-0 top-[var(--header-height)] z-40 flex flex-col gap-4 border-b border-gold/30 bg-charcoal/98 px-5 py-6 backdrop-blur-md transition duration-200 md:static md:z-auto md:flex-row md:items-center md:gap-8 md:border-b-0 md:bg-transparent md:p-0 md:backdrop-blur-none",
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100"
        )}
      >
        <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7">
          {items.map((item) => {
            const isActive = item.href === pathname;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "block py-2 text-[0.95rem] font-medium transition-colors duration-200 md:py-1",
                    isActive
                      ? "text-gold-light"
                      : "text-ivory-secondary hover:text-gold-light"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <ButtonLink
          href="/#contact"
          size="sm"
          onClick={() => setIsOpen(false)}
          className="w-full md:w-auto"
        >
          Book Styling
        </ButtonLink>
      </nav>
    </div>
  );
}
