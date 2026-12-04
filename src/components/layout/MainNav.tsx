"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PRIMARY_NAV_ITEMS } from "@/config/navigation";
import { cn } from "@/lib/cn";
import type { NavItem } from "@/types";
import { HeaderSearch } from "./HeaderSearch";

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
      if (window.innerWidth >= 768) {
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
    <div className="flex items-center gap-2 sm:gap-3 md:gap-7">
      <nav
        id="primary-navigation"
        aria-label="Primary navigation"
        className={cn(
          "fixed inset-x-0 top-[var(--header-height)] z-40 flex flex-col gap-3 border-b border-gold/30 bg-charcoal px-5 py-6 shadow-[0_20px_40px_rgba(0,0,0,0.6)] transition duration-200 md:static md:z-auto md:flex-row md:items-center md:gap-7 md:border-b-0 md:bg-transparent md:p-0 md:shadow-none",
          isOpen
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-4 opacity-0 md:pointer-events-auto md:translate-y-0 md:opacity-100"
        )}
      >
        <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-7">
          {items.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "block rounded-md px-2 py-2.5 text-[0.95rem] font-medium transition-colors duration-200 md:px-0 md:py-1",
                    isActive
                      ? "bg-gold/10 text-gold-light md:bg-transparent"
                      : "text-ivory-secondary hover:text-gold-light"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="flex items-center gap-2">
        <HeaderSearch />

        <button
          type="button"
          aria-label="Shopping bag (0 items)"
          title="Shopping bag coming soon"
          className="relative inline-flex h-10 w-10 items-center justify-center rounded-md border border-ivory/10 bg-surface/80 text-ivory-secondary transition-colors hover:border-gold/40 hover:text-gold-light"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-4.5 w-4.5"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
          <span
            aria-hidden="true"
            className="absolute -right-1 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-gold px-1 text-[0.62rem] font-bold leading-none text-charcoal"
          >
            0
          </span>
        </button>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md border border-ivory/10 bg-surface p-2.5 md:hidden"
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
      </div>
    </div>
  );
}
