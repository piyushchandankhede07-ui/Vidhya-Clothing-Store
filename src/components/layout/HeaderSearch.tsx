"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { PRODUCTS } from "@/data/products";
import { formatINR } from "@/lib/format";

export function HeaderSearch() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) {
      return [];
    }
    return PRODUCTS.filter(
      (product) =>
        product.name.toLowerCase().includes(trimmed) ||
        product.category.toLowerCase().includes(trimmed) ||
        product.gender.toLowerCase().includes(trimmed)
    ).slice(0, 5);
  }, [query]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-controls="header-search-panel"
        aria-label="Search store catalog"
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-ivory/10 bg-surface/80 text-ivory-secondary transition-colors hover:border-gold/40 hover:text-gold-light"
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
          <circle cx="11" cy="11" r="7" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
      </button>

      {isOpen ? (
        <div
          id="header-search-panel"
          role="dialog"
          aria-label="Search products"
          className="fixed inset-x-4 top-[calc(var(--header-height)+0.5rem)] z-50 rounded-xl border border-gold/30 bg-charcoal-alt p-4 shadow-[0_20px_50px_rgba(0,0,0,0.6)] md:absolute md:inset-x-auto md:right-0 md:top-12 md:w-96"
        >
          <div className="flex items-center gap-2 rounded-lg border border-ivory/15 bg-charcoal px-3 py-2">
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search shirts, kurtis, dresses..."
              aria-label="Search products by name or category"
              className="w-full bg-transparent text-sm text-ivory placeholder:text-ivory-muted focus:outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-xs text-ivory-muted hover:text-gold-light"
              >
                Clear
              </button>
            ) : null}
          </div>

          <div className="mt-3">
            {!query.trim() ? (
              <div className="flex flex-wrap gap-2 text-xs text-ivory-muted">
                <span>Quick links:</span>
                <Link
                  href="/men"
                  onClick={() => setIsOpen(false)}
                  className="text-gold-light hover:underline"
                >
                  Men&apos;s Collection
                </Link>
                <span>&middot;</span>
                <Link
                  href="/women"
                  onClick={() => setIsOpen(false)}
                  className="text-gold-light hover:underline"
                >
                  Women&apos;s Collection
                </Link>
              </div>
            ) : results.length === 0 ? (
              <p className="py-2 text-xs text-ivory-secondary">
                No items matched &ldquo;{query}&rdquo;. Try browsing{" "}
                <Link
                  href="/men"
                  onClick={() => setIsOpen(false)}
                  className="text-gold-light underline"
                >
                  Men
                </Link>{" "}
                or{" "}
                <Link
                  href="/women"
                  onClick={() => setIsOpen(false)}
                  className="text-gold-light underline"
                >
                  Women
                </Link>
                .
              </p>
            ) : (
              <ul className="divide-y divide-ivory/10">
                {results.map((product) => (
                  <li key={product.id}>
                    <Link
                      href={product.gender === "men" ? "/men" : "/women"}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 py-2.5 transition-colors hover:bg-surface/60"
                    >
                      <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded bg-surface">
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-ivory">
                          {product.name}
                        </p>
                        <p className="text-xs text-ivory-muted">
                          {product.category} &middot;{" "}
                          <span className="capitalize">{product.gender}</span>
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-gold-light">
                        {formatINR(product.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}
