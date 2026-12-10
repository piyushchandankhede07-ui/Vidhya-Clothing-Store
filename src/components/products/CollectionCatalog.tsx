"use client";

import { useMemo, useState, useTransition } from "react";
import { Button, ButtonLink } from "@/components/ui";
import {
  DEFAULT_CATALOG_FILTERS,
  filterAndSortProducts,
  getAvailableCategories,
  getAvailableSizes,
  PRICE_RANGE_OPTIONS,
  SORT_OPTIONS,
  type CatalogFilterState,
  type GenderFilterId,
  type PriceRangeId,
  type SortOptionId,
} from "@/lib/catalog";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";
import { ProductGrid } from "./ProductGrid";

interface CollectionCatalogProps {
  products: Product[];
  showGenderFilter?: boolean;
  showSearchInput?: boolean;
  initialQuery?: string;
}

const GENDER_FILTER_OPTIONS: Array<{ id: GenderFilterId; label: string }> = [
  { id: "all", label: "All Collections" },
  { id: "men", label: "Men" },
  { id: "women", label: "Women" },
];

export function CollectionCatalog({
  products,
  showGenderFilter = false,
  showSearchInput = true,
  initialQuery = "",
}: CollectionCatalogProps) {
  const [filters, setFilters] = useState<CatalogFilterState>({
    ...DEFAULT_CATALOG_FILTERS,
    query: initialQuery,
  });
  const [isPending, startTransition] = useTransition();

  const genderScopedProducts = useMemo(() => {
    if (!showGenderFilter || filters.gender === "all") {
      return products;
    }
    return products.filter((item) => item.gender === filters.gender);
  }, [products, showGenderFilter, filters.gender]);

  const categories = useMemo(
    () => getAvailableCategories(genderScopedProducts),
    [genderScopedProducts]
  );

  const sizes = useMemo(
    () => getAvailableSizes(genderScopedProducts),
    [genderScopedProducts]
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(products, filters),
    [products, filters]
  );

  const hasActiveFilters =
    filters.query.trim() !== "" ||
    filters.gender !== "all" ||
    filters.category !== "All" ||
    filters.priceRange !== "all" ||
    filters.size !== "All";

  const updateFilter = <K extends keyof CatalogFilterState>(
    key: K,
    value: CatalogFilterState[K]
  ) => {
    startTransition(() => {
      setFilters((prev) => {
        const next = { ...prev, [key]: value };
        if (key === "gender") {
          next.category = "All";
        }
        return next;
      });
    });
  };

  const clearAllFilters = () => {
    startTransition(() => {
      setFilters((prev) => ({
        ...DEFAULT_CATALOG_FILTERS,
        sortBy: prev.sortBy,
      }));
    });
  };

  return (
    <div className="space-y-8">
      <div className="space-y-5 rounded-2xl border border-ivory/10 bg-surface/60 p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {showSearchInput ? (
            <div className="relative w-full lg:max-w-md">
              <label htmlFor="catalog-search-input" className="sr-only">
                Search products by name
              </label>
              <input
                id="catalog-search-input"
                type="search"
                value={filters.query}
                onChange={(event) => updateFilter("query", event.target.value)}
                placeholder="Search by product name or category..."
                className="w-full rounded-lg border border-ivory/15 bg-charcoal py-2.5 pl-4 pr-16 text-sm text-ivory placeholder:text-ivory-muted focus:border-gold focus:outline-none"
              />
              {filters.query ? (
                <button
                  type="button"
                  onClick={() => updateFilter("query", "")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-medium text-ivory-muted hover:text-gold-light"
                >
                  Clear
                </button>
              ) : null}
            </div>
          ) : null}

          <div className="flex flex-wrap items-center justify-between gap-3 lg:ml-auto">
            <div className="flex items-center gap-2.5">
              <label
                htmlFor="catalog-sort-select"
                className="text-xs font-medium text-ivory-muted"
              >
                Sort by
              </label>
              <select
                id="catalog-sort-select"
                value={filters.sortBy}
                onChange={(event) =>
                  updateFilter("sortBy", event.target.value as SortOptionId)
                }
                className="rounded-lg border border-ivory/15 bg-charcoal px-3 py-2 text-xs font-medium text-ivory focus:border-gold focus:outline-none"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            {hasActiveFilters ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="text-gold-light hover:text-ivory"
              >
                Clear all filters
              </Button>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 border-t border-ivory/10 pt-5 md:grid-cols-2 lg:grid-cols-3">
          {showGenderFilter ? (
            <div>
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
                Collection
              </p>
              <div
                role="group"
                aria-label="Filter by collection"
                className="flex flex-wrap gap-2"
              >
                {GENDER_FILTER_OPTIONS.map((option) => {
                  const isActive = filters.gender === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => updateFilter("gender", option.id)}
                      aria-pressed={isActive}
                      className={cn(
                        "rounded-full border px-3.5 py-1 text-xs font-semibold transition duration-200",
                        isActive
                          ? "border-gold bg-gold text-charcoal"
                          : "border-ivory/15 bg-charcoal text-ivory-secondary hover:border-gold/45 hover:text-gold-light"
                      )}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          <div className={cn(!showGenderFilter && "md:col-span-2 lg:col-span-1")}>
            <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
              Category
            </p>
            <div
              role="group"
              aria-label="Filter by category"
              className="flex flex-wrap gap-2"
            >
              {categories.map((category) => {
                const isActive = category === filters.category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => updateFilter("category", category)}
                    aria-pressed={isActive}
                    className={cn(
                      "rounded-full border px-3.5 py-1 text-xs font-semibold transition duration-200",
                      isActive
                        ? "border-gold bg-gold text-charcoal"
                        : "border-ivory/15 bg-charcoal text-ivory-secondary hover:border-gold/45 hover:text-gold-light"
                    )}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
              Price Range
            </p>
            <div
              role="group"
              aria-label="Filter by price range"
              className="flex flex-wrap gap-2"
            >
              {PRICE_RANGE_OPTIONS.map((option) => {
                const isActive = filters.priceRange === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() =>
                      updateFilter("priceRange", option.id as PriceRangeId)
                    }
                    aria-pressed={isActive}
                    className={cn(
                      "rounded-full border px-3.5 py-1 text-xs font-semibold transition duration-200",
                      isActive
                        ? "border-gold bg-gold text-charcoal"
                        : "border-ivory/15 bg-charcoal text-ivory-secondary hover:border-gold/45 hover:text-gold-light"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={cn(showGenderFilter && "md:col-span-2 lg:col-span-3")}>
            <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-gold">
              Size
            </p>
            <div
              role="group"
              aria-label="Filter by size"
              className="flex flex-wrap gap-2"
            >
              {sizes.map((size) => {
                const isActive = filters.size === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => updateFilter("size", size)}
                    aria-pressed={isActive}
                    className={cn(
                      "min-w-[2.5rem] rounded-md border px-3 py-1 text-xs font-semibold transition duration-200",
                      isActive
                        ? "border-gold bg-gold text-charcoal"
                        : "border-ivory/15 bg-charcoal text-ivory-secondary hover:border-gold/45 hover:text-gold-light"
                    )}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ivory-muted">
        <p role="status" aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-ivory">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "product" : "products"}
          {filters.query.trim() ? (
            <>
              {" "}
              for &ldquo;<span className="text-gold-light">{filters.query.trim()}</span>&rdquo;
            </>
          ) : null}
        </p>
        {isPending ? (
          <span className="text-gold-light">Updating results...</span>
        ) : null}
      </div>

      <div className={cn("transition-opacity duration-200", isPending && "opacity-65")}>
        <ProductGrid
          products={filteredProducts}
          columns={3}
          emptyState={
            <div className="rounded-2xl border border-ivory/10 bg-surface px-6 py-12 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold">
                No Matching Styles
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-ivory">
                We couldn&apos;t find products matching your current filters
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-ivory-secondary">
                Try clearing a price, size, or category filter, or explore our
                full men&apos;s and women&apos;s collections.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Button type="button" onClick={clearAllFilters}>
                  Clear All Filters
                </Button>
                <ButtonLink href="/men" variant="outline">
                  Shop Men
                </ButtonLink>
                <ButtonLink href="/women" variant="outline">
                  Shop Women
                </ButtonLink>
              </div>
            </div>
          }
        />
      </div>
    </div>
  );
}
