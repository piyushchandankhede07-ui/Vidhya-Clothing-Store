import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import type { Product } from "@/types";
import { ProductCard } from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  columns?: 2 | 3 | 4;
  emptyState?: ReactNode;
  className?: string;
}

const COLUMN_CLASSES: Record<2 | 3 | 4, string> = {
  2: "grid-cols-1 sm:grid-cols-2",
  3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
  4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
};

export function ProductGrid({
  products,
  columns = 3,
  emptyState,
  className,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      emptyState ?? (
        <div className="rounded-xl border border-ivory/10 bg-surface p-8 text-center text-sm text-ivory-secondary">
          No products match the selected criteria right now.
        </div>
      )
    );
  }

  return (
    <div className={cn("grid gap-6", COLUMN_CLASSES[columns], className)}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
