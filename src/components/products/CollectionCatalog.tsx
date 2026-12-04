"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";
import { ProductGrid } from "./ProductGrid";

interface CollectionCatalogProps {
  products: Product[];
}

export function CollectionCatalog({ products }: CollectionCatalogProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((item) => item.category)));
    return ["All", ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "All") {
      return products;
    }
    return products.filter((item) => item.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Filter collection by category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const isActive = category === selectedCategory;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-4 py-1.5 text-xs font-semibold tracking-wide transition duration-200",
                  isActive
                    ? "border-gold bg-gold text-charcoal"
                    : "border-ivory/15 bg-surface text-ivory-secondary hover:border-gold/40 hover:text-gold-light"
                )}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-ivory-muted">
          Showing{" "}
          <span className="font-semibold text-ivory">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "item" : "items"}
        </p>
      </div>

      <ProductGrid products={filteredProducts} columns={3} />
    </div>
  );
}
